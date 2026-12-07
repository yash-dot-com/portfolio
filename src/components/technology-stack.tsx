"use client";

import Image from "next/image";
import { Tooltip } from "radix-ui";
import { useState } from "react";

type Technology = {
  name: string;
  icon: string;
  darkIcon?: string;
};

const featuredTechnologies = [
  { name: "AWS", icon: "aws_light.svg", darkIcon: "aws_dark.svg" },
  { name: "Docker", icon: "docker.svg" },
  { name: "Kubernetes", icon: "kubernetes.svg" },
  { name: "Rust", icon: "rust.svg", darkIcon: "rust_dark.svg" },
  { name: "Go", icon: "golang.svg", darkIcon: "golang_dark.svg" },
  { name: "Next.js", icon: "nextjs_icon_dark.svg" },
  { name: "PostgreSQL", icon: "postgresql.svg" },
  { name: "TypeScript", icon: "typescript.svg" },
  { name: "Python", icon: "python.svg" },
] as const satisfies readonly Technology[];

const technologies = [
  ...featuredTechnologies,
  { name: "Tauri", icon: "tauri.svg" },
  { name: "React", icon: "react_light.svg", darkIcon: "react_dark.svg" },
  { name: "OpenAI API", icon: "openai.svg", darkIcon: "openai_dark.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss.svg" },
  { name: "Node.js", icon: "nodejs.svg" },
  { name: "Express", icon: "expressjs.svg", darkIcon: "expressjs_dark.svg" },
  {
    name: "Drizzle",
    icon: "drizzle-orm_light.svg",
    darkIcon: "drizzle-orm_dark.svg",
  },
  { name: "Redis", icon: "redis.svg" },
  { name: "Railway", icon: "railway.svg", darkIcon: "railway_dark.svg" },
  { name: "SQLite", icon: "sqlite.svg" },
  { name: "Terraform", icon: "terraform.svg" },
  { name: "Zod", icon: "zod.svg" },
] as const satisfies readonly Technology[];

export type TechnologyName = (typeof technologies)[number]["name"];

const iconDirectory = "/technology/svgl";

export function TechnologyStack() {
  return (
    <section className="index-section" aria-labelledby="technology-heading">
      <h2 id="technology-heading">technology</h2>
      <TechnologyIcons />
    </section>
  );
}

export function TechnologyIcons({
  names,
}: {
  names?: readonly TechnologyName[];
}) {
  const [activeName, setActiveName] = useState<string | null>(null);
  const icons: readonly Technology[] = names
    ? technologies.filter(({ name }) => names.includes(name))
    : featuredTechnologies;

  return (
    <Tooltip.Provider delayDuration={250}>
      <span className="technology-list">
        {icons.map(({ name, icon, darkIcon }) => (
          <Tooltip.Root
            key={name}
            open={activeName === name}
            onOpenChange={(open) => {
              setActiveName((current) => {
                if (open) return name;
                return current === name ? null : current;
              });
            }}
          >
            <Tooltip.Trigger
              className="technology-mark"
              type="button"
              aria-label={name}
              onClick={(event) => {
                event.preventDefault();
                setActiveName(name);
              }}
            >
              <Image
                className={darkIcon ? "technology-logo-light" : undefined}
                src={`${iconDirectory}/${icon}`}
                alt=""
                width={20}
                height={20}
                unoptimized
              />
              {darkIcon && (
                <Image
                  className="technology-logo-dark"
                  src={`${iconDirectory}/${darkIcon}`}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                />
              )}
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                className="technology-tooltip"
                sideOffset={5}
                collisionPadding={8}
              >
                {name}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </span>
    </Tooltip.Provider>
  );
}
