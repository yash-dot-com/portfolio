// GitHub Graph by Unlumen UI (https://ui.unlumen.com/r/github-graph.json)
"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

export type GithubGraphVariant = "github" | "graphite" | "ocean" | "violet";
export type GithubGraphAnimation = "none" | "wave" | "scan" | "cascade";
export type GithubGraphAmbientEffect = "none" | "tide" | "drift" | "twinkle";

export type GithubContribution = {
  date: string;
  count: number;
  level?: number;
};

export type GithubContributionCell = GithubContribution & {
  level: number;
};

export type GithubContributionWeek = GithubContributionCell[];

export interface GithubGraphProps {
  /** GitHub username, with or without a leading @. @default "shadcn" */
  account?: string;
  /** Number of recent calendar months to display. @default 6 */
  months?: number;
  /** Color treatment for contribution levels. @default "github" */
  variant?: GithubGraphVariant;
  /** Entrance choreography for graph cells. Use "none" to render immediately. @default "wave" */
  animation?: GithubGraphAnimation;
  /** Animation multiplier; higher values reveal the graph faster. @default 1 */
  animationSpeed?: number;
  /** Size of each contribution cell in pixels. @default 18 */
  cellSize?: number;
  /** Space between contribution cells in pixels. @default 4 */
  cellGap?: number;
  /** Corner radius of contribution cells in pixels. @default 3 */
  cellRadius?: number;
  /** Fills the available width with a responsive grid instead of fixed seven-day columns. @default false */
  autoFit?: boolean;
  /** Shows the contribution-level legend. @default false */
  showLegend?: boolean;
  /** Shows the account name above the graph. @default true */
  showAccount?: boolean;
  /** Persistent, subtle motion pattern applied to graph cells. @default "twinkle" */
  ambientEffect?: GithubGraphAmbientEffect;
  /** Strength of the persistent cell motion. @default 0.65 */
  ambientIntensity?: number;
  /** Optional preloaded contributions, which bypass the public fetch. */
  data?: GithubContribution[];
  className?: string;
}

type ResourceState =
  | { status: "loading" }
  | { status: "ready"; contributions: GithubContribution[] }
  | { status: "error"; message: string };

const CONTRIBUTIONS_ENDPOINT =
  "https://github-contributions-api.jogruber.de/v4";
const contributionFreshness = 15 * 60 * 1000;
const contributionCache = new Map<
  string,
  { contributions: GithubContribution[]; day: string | null; fetchedAt: number }
>();
const pendingContributions = new Map<string, Promise<GithubContribution[]>>();

function requestContributions(account: string, day: string | null) {
  const pending = pendingContributions.get(account);
  if (pending) return pending;

  const timeout = AbortSignal.timeout(12_000);
  const request = fetch(`${CONTRIBUTIONS_ENDPOINT}/${account}?y=last`, {
    cache: contributionCache.has(account) ? "no-cache" : undefined,
    signal: timeout,
  })
    .then(async (response) => {
      if (!response.ok) throw new Error("Could not load contributions.");
      const payload = (await response.json()) as {
        contributions?: GithubContribution[];
      };
      if (!Array.isArray(payload.contributions)) {
        throw new Error("No public contributions were returned.");
      }
      contributionCache.set(account, {
        contributions: payload.contributions,
        day,
        fetchedAt: Date.now(),
      });
      return payload.contributions;
    })
    .catch((error: unknown) => {
      if (timeout.aborted)
        throw new Error("Contribution activity took too long to load.");
      throw error;
    })
    .finally(() => pendingContributions.delete(account));

  pendingContributions.set(account, request);
  return request;
}

const monthLabel = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});

const VARIANTS: Record<
  GithubGraphVariant,
  [string, string, string, string, string]
> = {
  github: [
    "var(--github-level-0)",
    "var(--github-level-1)",
    "var(--github-level-2)",
    "var(--github-level-3)",
    "var(--github-level-4)",
  ],
  graphite: ["#eeeeee", "#cccccc", "#969696", "#5f5f5f", "#171717"],
  ocean: ["#e6f5ff", "#b4e2ff", "#62bdf5", "#2585d8", "#124e93"],
  violet: ["#f2eaff", "#dcc5ff", "#b486ff", "#8355df", "#52269c"],
};

function dateFromISO(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function localCalendarDate(date = new Date()): string {
  return isoDate(
    new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())),
  );
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function fallbackLevel(count: number, maxCount: number): number {
  if (!Number.isFinite(count) || count <= 0 || maxCount <= 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((count / maxCount) * 4)));
}

/** Returns a valid GitHub handle without its optional @ prefix. */
export function normalizeGithubAccount(account: string): string | null {
  const normalized = account.trim().replace(/^@+/, "");
  return /^(?!-)[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(normalized)
    ? normalized
    : null;
}

/** Builds Sunday-first calendar columns and fills missing dates with level zero. */
export function buildContributionWeeks(
  contributions: GithubContribution[],
  alignToWeek = true,
): GithubContributionWeek[] {
  const valid = contributions
    .map((item) => ({ ...item, parsedDate: dateFromISO(item.date) }))
    .filter(
      (item): item is GithubContribution & { parsedDate: Date } =>
        item.parsedDate !== null && Number.isFinite(item.count),
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  const firstDate = valid[0]?.parsedDate;
  const lastDate = valid.at(-1)?.parsedDate;
  if (!firstDate || !lastDate) return [];

  const maxCount = Math.max(0, ...valid.map((item) => item.count));
  const byDate = new Map(valid.map((item) => [item.date, item]));
  const startDate = alignToWeek
    ? addDays(firstDate, -firstDate.getUTCDay())
    : firstDate;
  const cells: GithubContributionCell[] = [];

  for (let date = startDate; date <= lastDate; date = addDays(date, 1)) {
    const key = isoDate(date);
    const contribution = byDate.get(key);
    const count = Math.max(0, contribution?.count ?? 0);
    const explicitLevel = contribution?.level;
    const level =
      count === 0
        ? 0
        : typeof explicitLevel === "number" &&
            Number.isInteger(explicitLevel) &&
            explicitLevel >= 1 &&
            explicitLevel <= 4
          ? explicitLevel
          : fallbackLevel(count, maxCount);

    cells.push({ date: key, count, level });
  }

  return Array.from({ length: Math.ceil(cells.length / 7) }, (_, index) =>
    cells.slice(index * 7, index * 7 + 7),
  );
}

function buildRollingCalendar(
  contributions: GithubContribution[],
  today: string,
  columns: number,
  months: number,
): GithubContributionWeek[] {
  const current = dateFromISO(today);
  if (!current || !contributions.length) return [];

  const year = current.getUTCFullYear();
  const month = current.getUTCMonth();
  const monthEnd = new Date(Date.UTC(year, month + 1, 0));
  const monthEndSaturday = addDays(monthEnd, 6 - monthEnd.getUTCDay());
  const currentSaturday = addDays(current, 6 - current.getUTCDay());
  // Even in a very narrow container, leave room for the current week.
  const end = new Date(
    Math.min(+monthEndSaturday, +addDays(currentSaturday, (columns - 1) * 7)),
  );
  const historyMonths = Math.max(1, Math.min(12, Math.round(months)));
  const historyStart = new Date(Date.UTC(year, month - historyMonths, 1));
  const historySunday = addDays(historyStart, -historyStart.getUTCDay());
  const start = isoDate(
    new Date(Math.max(+historySunday, +addDays(end, 1 - columns * 7))),
  );

  return buildContributionWeeks([
    { date: start, count: 0 },
    { date: isoDate(end), count: 0 },
    ...contributions.filter(({ date }) => date >= start && date <= today),
  ]);
}

function selectRecentContributions(
  contributions: GithubContribution[],
  months: number,
): GithubContribution[] {
  const parsed = contributions
    .map((contribution) => ({
      contribution,
      date: dateFromISO(contribution.date),
    }))
    .filter(
      (item): item is { contribution: GithubContribution; date: Date } =>
        item.date !== null,
    );
  const latest = parsed.reduce<Date | null>(
    (current, item) => (!current || item.date > current ? item.date : current),
    null,
  );

  if (!latest) return [];

  const start = new Date(latest);
  start.setUTCMonth(
    start.getUTCMonth() - Math.max(1, Math.min(12, Math.round(months))),
  );
  return parsed
    .filter((item) => item.date >= start)
    .map((item) => item.contribution);
}

function formatContributionLabel(contribution: GithubContributionCell): string {
  const date = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(dateFromISO(contribution.date) ?? new Date());
  const label = contribution.count === 1 ? "contribution" : "contributions";
  return `${contribution.count} ${label} · ${date}`;
}

function getCellDelay(
  animation: GithubGraphAnimation,
  weekIndex: number,
  dayIndex: number,
  speed: number,
): number {
  if (animation === "none") return 0;

  const step =
    animation === "wave"
      ? weekIndex * 0.026 + dayIndex * 0.016
      : animation === "scan"
        ? weekIndex * 0.03
        : (weekIndex + dayIndex * 2) * 0.018;
  return step / Math.max(speed, 0.1);
}

function getAmbientCellMotion(
  effect: GithubGraphAmbientEffect,
  intensity: number,
  weekIndex: number,
  dayIndex: number,
  entranceDelay: number,
) {
  const strength = Math.min(1, Math.max(0, intensity));
  const seed = ((weekIndex * 17 + dayIndex * 31) % 11) / 10;
  const isTide = effect === "tide";
  const isDrift = effect === "drift";
  const duration = isTide ? 3.2 : isDrift ? 3.8 + seed : 2 + seed * 1.4;
  const delay =
    entranceDelay +
    (isTide ? (weekIndex + dayIndex * 1.8) * 0.055 : seed * 0.85);
  const lowOpacity = 1 - (isTide ? 0.24 : isDrift ? 0.16 : 0.34) * strength;
  const smallScale = 1 - (isTide ? 0.07 : isDrift ? 0.04 : 0.08) * strength;

  return {
    animate: {
      opacity: isDrift
        ? [1, lowOpacity, 1 - 0.06 * strength, 1]
        : [1, lowOpacity, 1],
      scale: isDrift
        ? [1, smallScale, 1 + 0.025 * strength, 1]
        : [1, smallScale, 1],
    },
    transition: {
      opacity: {
        duration,
        delay,
        ease: "easeInOut" as const,
        repeat: Infinity,
      },
      scale: { duration, delay, ease: "easeInOut" as const, repeat: Infinity },
    },
  };
}

const ContributionCell = React.memo(function ContributionCell({
  contribution,
  columnIndex,
  rowIndex,
  cellSize,
  radius,
  color,
  tabStop,
  animation,
  animationSpeed,
  ambientEffect,
  ambientIntensity,
  showTooltip,
  hideTooltip,
  focusDate,
}: {
  contribution: GithubContributionCell;
  columnIndex: number;
  rowIndex: number;
  cellSize: number;
  radius: number;
  color: string;
  tabStop: boolean;
  animation: GithubGraphAnimation;
  animationSpeed: number;
  ambientEffect: GithubGraphAmbientEffect;
  ambientIntensity: number;
  showTooltip: (
    element: HTMLButtonElement,
    contribution: GithubContributionCell,
    pointer?: { clientX: number; clientY: number },
  ) => void;
  hideTooltip: () => void;
  focusDate: (date: string) => void;
}) {
  const delay = getCellDelay(animation, columnIndex, rowIndex, animationSpeed);
  const animates = animation !== "none";
  const ambient =
    ambientEffect !== "none"
      ? getAmbientCellMotion(
          ambientEffect,
          ambientIntensity,
          columnIndex,
          rowIndex,
          delay,
        )
      : undefined;
  const Button = animates ? motion.button : "button";

  return (
    <Button
      type="button"
      aria-label={formatContributionLabel(contribution)}
      tabIndex={tabStop ? 0 : -1}
      className="relative outline-none ring-offset-2 ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-foreground/60"
      style={{
        width: cellSize,
        height: cellSize,
        borderRadius: radius,
        backgroundColor: ambient ? undefined : color,
      }}
      {...(animates
        ? {
            initial: { opacity: 0, scale: 0.35, y: 4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            transition: {
              opacity: { duration: 0.14, delay },
              y: {
                type: "spring" as const,
                stiffness: 520,
                damping: 28,
                delay,
              },
              scale: { type: "spring" as const, stiffness: 900, damping: 32 },
            },
          }
        : {})}
      onMouseEnter={(event) =>
        showTooltip(event.currentTarget, contribution, event)
      }
      onFocus={(event) => {
        focusDate(contribution.date);
        showTooltip(event.currentTarget, contribution);
      }}
      onBlur={hideTooltip}
    >
      {ambient && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: color, borderRadius: radius }}
          {...ambient}
        />
      )}
    </Button>
  );
});

function LoadingGraph({
  cellSize,
  cellGap,
  cellRadius,
  months,
  autoFit,
}: Required<
  Pick<
    GithubGraphProps,
    "cellSize" | "cellGap" | "cellRadius" | "months" | "autoFit"
  >
>) {
  const weekCount = Math.ceil((Math.max(1, months) * 31 + 6) / 7);

  if (!autoFit && cellRadius === 0) {
    const step = cellSize + cellGap;
    const row = `#000 0 ${cellSize}px, transparent ${cellSize}px ${step}px`;
    return (
      <div className="pt-[24px] pb-2" aria-hidden="true">
        <div
          className="motion-safe:animate-pulse bg-muted"
          style={{
            height: 7 * step - cellGap,
            maxWidth: weekCount * step - cellGap,
            maskImage: `repeating-linear-gradient(to right, ${row}), repeating-linear-gradient(to bottom, ${row})`,
            maskComposite: "intersect",
          }}
        />
      </div>
    );
  }

  if (autoFit) {
    return (
      <div className="w-full overflow-hidden" aria-hidden="true">
        <div
          className="grid w-full"
          style={{
            gridTemplateColumns: `repeat(auto-fill, ${cellSize}px)`,
            gap: cellGap,
            justifyContent: "space-between",
          }}
        >
          {Array.from({ length: weekCount * 7 }, (_, index) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: Placeholders have fixed positions and no state.
              key={index}
              className="motion-safe:animate-pulse bg-muted"
              style={{
                width: cellSize,
                height: cellSize,
                borderRadius: cellRadius,
                animationDelay: `${index * 12}ms`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden pt-[24px] pb-2" aria-hidden="true">
      <div className="flex min-w-max" style={{ gap: cellGap }}>
        {Array.from({ length: weekCount }, (_, week) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: Placeholders have fixed positions and no state.
            key={week}
            className="grid grid-rows-7"
            style={{ gap: cellGap }}
          >
            {Array.from({ length: 7 }, (_, day) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: Placeholders have fixed positions and no state.
                key={day}
                className="motion-safe:animate-pulse bg-muted"
                style={{
                  width: cellSize,
                  height: cellSize,
                  borderRadius: cellRadius,
                  animationDelay: `${(week + day) * 12}ms`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function GithubGraph({
  account = "shadcn",
  months = 6,
  variant = "github",
  animation = "wave",
  animationSpeed = 1,
  cellSize = 18,
  cellGap = 4,
  cellRadius = 3,
  autoFit = false,
  showLegend = false,
  showAccount = true,
  ambientEffect = "twinkle",
  ambientIntensity = 0.65,
  data,
  className,
}: GithubGraphProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const normalizedAccount = React.useMemo(
    () => normalizeGithubAccount(account),
    [account],
  );
  const cacheKey = normalizedAccount?.toLowerCase();
  const [cachedOnMount] = React.useState(() =>
    !data && cacheKey && contributionCache.has(cacheKey) ? cacheKey : undefined,
  );
  const [resource, setResource] = React.useState<ResourceState>(() => {
    const contributions =
      data ??
      (cacheKey ? contributionCache.get(cacheKey)?.contributions : undefined);
    return contributions
      ? { status: "ready", contributions }
      : { status: "loading" };
  });
  const [availableWidth, setAvailableWidth] = React.useState(0);
  const [today, setToday] = React.useState(() => localCalendarDate());
  const refreshDay = autoFit ? null : today;
  const [focusedDate, setFocusedDate] = React.useState<string>();
  const [hoveredContribution, setHoveredContribution] = React.useState<{
    contribution: GithubContributionCell;
    left: number;
    top: number;
    originLeft: number;
    originTop: number;
    placement: "above" | "below";
  } | null>(null);
  const colors = VARIANTS[variant];
  const resolvedCellRadius = Math.max(
    0,
    Math.min(cellRadius, Math.max(0, cellSize) / 2),
  );
  const columnCount = Math.max(
    1,
    Math.floor(
      (availableWidth + Math.max(0, cellGap)) / Math.max(1, cellSize + cellGap),
    ),
  );

  React.useLayoutEffect(() => {
    if (!rootRef.current) return;

    const root = rootRef.current;
    const updateWidth = () => setAvailableWidth(root.clientWidth);
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (autoFit) return;

    let timer: number;
    const updateDate = () => {
      const now = new Date();
      setToday(localCalendarDate(now));
      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 0);
      timer = window.setTimeout(updateDate, +nextMidnight - +now);
    };

    updateDate();
    return () => window.clearTimeout(timer);
  }, [autoFit]);

  React.useEffect(() => {
    function showContributions(contributions: GithubContribution[]) {
      setResource((previous) =>
        previous.status === "ready" && previous.contributions === contributions
          ? previous
          : { status: "ready", contributions },
      );
    }

    if (data) return showContributions(data);
    if (!cacheKey) {
      setResource({
        status: "error",
        message: "Enter a valid GitHub username.",
      });
      return;
    }

    const cached = contributionCache.get(cacheKey);
    if (cached) {
      showContributions(cached.contributions);
      if (
        cached.day === refreshDay &&
        Date.now() - cached.fetchedAt < contributionFreshness
      )
        return;
    } else {
      setResource((previous) =>
        previous.status === "loading" ? previous : { status: "loading" },
      );
    }

    let active = true;
    void requestContributions(cacheKey, refreshDay)
      .then((contributions) => {
        if (active) showContributions(contributions);
      })
      .catch((error: unknown) => {
        if (!active || cached) return;
        setResource({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Could not load contributions.",
        });
      });

    // A remount can reuse this request even after the current view goes away.
    return () => {
      active = false;
    };
  }, [data, cacheKey, refreshDay]);

  const weeks = React.useMemo(() => {
    if (resource.status !== "ready") return [];
    return autoFit
      ? buildContributionWeeks(
          selectRecentContributions(resource.contributions, months),
          false,
        )
      : buildRollingCalendar(
          resource.contributions,
          today,
          columnCount,
          months,
        );
  }, [autoFit, columnCount, months, resource, today]);

  const tabStopDate = weeks.some((week) =>
    week.some((contribution) => contribution.date === focusedDate),
  )
    ? focusedDate
    : autoFit
      ? weeks.at(-1)?.at(-1)?.date
      : today;
  const animationKey = `${normalizedAccount ?? account}-${months}-${variant}-${animation}-${cellSize}-${cellGap}-${autoFit}`;

  function handleGraphKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const offsets: Record<string, number> = {
      ArrowLeft: autoFit ? -1 : -7,
      ArrowRight: autoFit ? 1 : 7,
      ArrowUp: autoFit ? -columnCount : -1,
      ArrowDown: autoFit ? columnCount : 1,
    };
    if (event.key === "Escape") {
      setHoveredContribution(null);
      return;
    }
    const offset = offsets[event.key];
    if (offset === undefined && event.key !== "Home" && event.key !== "End")
      return;
    if (!(event.target instanceof HTMLButtonElement)) return;
    const cells = Array.from(event.currentTarget.querySelectorAll("button"));
    const index = cells.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? cells.length - 1
          : Math.max(0, Math.min(cells.length - 1, index + (offset ?? 0)));
    cells[next]?.focus();
  }

  const showTooltip = React.useCallback(
    (
      element: HTMLButtonElement,
      contribution: GithubContributionCell,
      pointer?: { clientX: number; clientY: number },
    ) => {
      const cellRect = element.getBoundingClientRect();
      const placement = cellRect.top > 56 ? "above" : "below";
      const left = Math.min(
        Math.max(cellRect.left + cellRect.width / 2, 96),
        window.innerWidth - 96,
      );
      setHoveredContribution({
        contribution,
        left,
        top: placement === "above" ? cellRect.top - 9 : cellRect.bottom + 9,
        originLeft: pointer?.clientX ?? left,
        originTop: pointer?.clientY ?? cellRect.top + cellRect.height / 2,
        placement,
      });
    },
    [],
  );
  const hideTooltip = React.useCallback(() => setHoveredContribution(null), []);
  const returningToCachedGraph =
    cachedOnMount !== undefined && cachedOnMount === cacheKey;
  const cellAnimation =
    reducedMotion || returningToCachedGraph ? "none" : animation;
  const cellAmbientEffect = reducedMotion ? "none" : ambientEffect;

  const renderContribution = (
    contribution: GithubContributionCell,
    columnIndex: number,
    rowIndex: number,
  ) => {
    return (
      <ContributionCell
        key={`${animationKey}-${contribution.date}`}
        contribution={contribution}
        columnIndex={columnIndex}
        rowIndex={rowIndex}
        cellSize={cellSize}
        radius={resolvedCellRadius}
        color={colors[contribution.level]}
        tabStop={contribution.date === tabStopDate}
        animation={cellAnimation}
        animationSpeed={animationSpeed}
        ambientEffect={cellAmbientEffect}
        ambientIntensity={ambientIntensity}
        showTooltip={showTooltip}
        hideTooltip={hideTooltip}
        focusDate={setFocusedDate}
      />
    );
  };

  return (
    <div
      ref={rootRef}
      className={cn("github-graph w-full", className)}
      aria-busy={resource.status === "loading"}
    >
      {showAccount && (
        <p className="mb-5 text-lg font-medium tracking-tight text-foreground">
          @{normalizedAccount ?? account}
        </p>
      )}

      {resource.status === "loading" && (
        <LoadingGraph
          cellSize={cellSize}
          cellGap={cellGap}
          cellRadius={resolvedCellRadius}
          months={months}
          autoFit={autoFit}
        />
      )}

      {(resource.status === "error" ||
        (resource.status === "ready" && weeks.length === 0)) && (
        <div className="text-sm text-muted-foreground">
          <output className="block">
            {resource.status === "error"
              ? resource.message
              : "No public contribution activity is available."}
          </output>
          {normalizedAccount && (
            <a
              className="text-foreground underline underline-offset-4"
              href={`https://github.com/${normalizedAccount}`}
            >
              View activity on GitHub
            </a>
          )}
        </div>
      )}

      {resource.status === "ready" && weeks.length > 0 && (
        <div
          className={autoFit ? "w-full overflow-hidden py-2" : "pt-[24px] pb-2"}
        >
          {/* biome-ignore lint/a11y/useSemanticElements: The layout groups informational controls without form semantics. */}
          <div
            className={cn("relative w-full", autoFit ? "grid" : "flex")}
            style={
              autoFit
                ? {
                    gridTemplateColumns: `repeat(auto-fill, ${cellSize}px)`,
                    gap: cellGap,
                    justifyContent: "space-between",
                  }
                : {
                    gap: cellGap,
                    justifyContent:
                      weeks.length === columnCount
                        ? "space-between"
                        : undefined,
                  }
            }
            role="group"
            aria-label={`GitHub contributions for ${normalizedAccount ?? account}`}
            onMouseLeave={hideTooltip}
            onKeyDown={handleGraphKeyDown}
          >
            {autoFit
              ? weeks
                  .flat()
                  .map((contribution, index) =>
                    renderContribution(
                      contribution,
                      index % columnCount,
                      Math.floor(index / columnCount),
                    ),
                  )
              : weeks.map((week, weekIndex) => {
                  const monthStart = week.find(
                    ({ date }) =>
                      date.endsWith("-01") &&
                      date.slice(0, 7) <= today.slice(0, 7),
                  );
                  const showFirstMonth =
                    weekIndex === 0 &&
                    !weeks[1]?.some(({ date }) => date.endsWith("-01"));
                  const month = dateFromISO(
                    monthStart?.date ??
                      (showFirstMonth ? (week[0]?.date ?? "") : ""),
                  );

                  return (
                    <div
                      key={week[0]?.date}
                      className="relative grid grid-rows-7"
                      style={{ gap: cellGap }}
                    >
                      {month && (
                        <span
                          className="absolute start-0 bottom-full mb-2 whitespace-nowrap text-[11px] leading-none text-muted-foreground"
                          aria-hidden="true"
                        >
                          {monthLabel.format(month)}
                        </span>
                      )}
                      {week.map((contribution, dayIndex) =>
                        contribution.date <= today ? (
                          renderContribution(contribution, weekIndex, dayIndex)
                        ) : (
                          <span
                            key={contribution.date}
                            aria-hidden="true"
                            className="opacity-50"
                            style={{
                              width: cellSize,
                              height: cellSize,
                              border: `1px solid ${colors[0]}`,
                              borderRadius: resolvedCellRadius,
                            }}
                          />
                        ),
                      )}
                    </div>
                  );
                })}
          </div>
        </div>
      )}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {hoveredContribution && (
              <motion.span
                role="tooltip"
                className="github-graph-tooltip pointer-events-none fixed whitespace-nowrap"
                initial={{
                  opacity: 0,
                  scale: 0.92,
                  left: hoveredContribution.originLeft,
                  top: hoveredContribution.originTop,
                  x: "-50%",
                  y: hoveredContribution.placement === "above" ? "-100%" : "0%",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  left: hoveredContribution.left,
                  top: hoveredContribution.top,
                  x: "-50%",
                  y: hoveredContribution.placement === "above" ? "-100%" : "0%",
                }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  opacity: { duration: 0.12 },
                  scale: { duration: 0.12 },
                  left: { type: "spring", stiffness: 620, damping: 42 },
                  top: { type: "spring", stiffness: 620, damping: 42 },
                  y: { duration: 0.12 },
                }}
              >
                {formatContributionLabel(hoveredContribution.contribution)}
              </motion.span>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {showLegend && resource.status === "ready" && (
        <div
          className="mt-4 flex gap-1.5"
          role="img"
          aria-label="Contribution levels, from no activity to most activity"
        >
          {colors.map((color) => (
            <span
              key={color}
              style={{
                width: cellSize,
                height: cellSize,
                backgroundColor: color,
                borderRadius: resolvedCellRadius,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      )}
    </div>
  );
}
