"use client";

import {
  Captions,
  LoaderCircle,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { loadYouTubeAPI, type YouTubePlayer } from "@/lib/youtube-player";

type VideoPlayerProps = {
  title: string;
  poster?: string;
  captionsSrc?: string;
  className?: string;
  muted?: boolean;
  loop?: boolean;
} & ({ youtubeId: string; src?: never } | { src: string; youtubeId?: never });

export function formatVideoTime(seconds: number) {
  const value = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0);
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const remainder = String(value % 60).padStart(2, "0");
  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${remainder}`
    : `${minutes}:${remainder}`;
}

export function VideoPlayer({
  title,
  poster,
  src,
  youtubeId,
  captionsSrc,
  className,
  muted: initiallyMuted = false,
  loop = false,
}: VideoPlayerProps) {
  const frame = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const native = useRef<HTMLVideoElement>(null);
  const youtube = useRef<YouTubePlayer | null>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [muted, setMuted] = useState(initiallyMuted);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [rates, setRates] = useState([0.5, 1, 1.5, 2]);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [canPip, setCanPip] = useState(false);
  const [pip, setPip] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const watchUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : undefined;
  const thumbnail =
    poster ??
    (youtubeId
      ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
      : undefined);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    setCanPip(Boolean(document.pictureInPictureEnabled));
    const change = () =>
      setFullscreen(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);

  useEffect(() => {
    const element = native.current;
    if (!element) return;
    const enter = () => setPip(true);
    const leave = () => setPip(false);
    element.addEventListener("enterpictureinpicture", enter);
    element.addEventListener("leavepictureinpicture", leave);
    return () => {
      element.removeEventListener("enterpictureinpicture", enter);
      element.removeEventListener("leavepictureinpicture", leave);
    };
  }, []);

  useEffect(() => {
    if (!active || !youtubeId || !mount.current) return;
    const container = mount.current;
    let disposed = false;
    let player: YouTubePlayer | undefined;
    let poll = 0;
    const fail = () => {
      if (disposed) return;
      setError("This video couldn’t load. Try again or watch on YouTube.");
      setBuffering(false);
      setPlaying(false);
      setReady(false);
    };
    const timeout = window.setTimeout(fail, 18000);
    loadYouTubeAPI()
      .then((api) => {
        if (disposed) return;
        const target = document.createElement("div");
        container.append(target);
        player = new api.Player(target, {
          host: "https://www.youtube-nocookie.com",
          videoId: youtubeId,
          width: "100%",
          height: "100%",
          playerVars: {
            controls: 1,
            playsinline: 1,
            rel: 0,
            fs: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target: instance }) => {
              if (disposed) return;
              window.clearTimeout(timeout);
              youtube.current = instance;
              instance.getIframe().title = title;
              instance
                .getIframe()
                .setAttribute("allow", "autoplay; encrypted-media; fullscreen");
              instance.getIframe().referrerPolicy =
                "strict-origin-when-cross-origin";
              if (initiallyMuted) instance.mute();
              setMuted(instance.isMuted());
              setDuration(instance.getDuration());
              setRates(instance.getAvailablePlaybackRates());
              setReady(true);
              setError("");
              setBuffering(false);
              instance.playVideo();
              poll = window.setInterval(() => {
                if (disposed) return;
                setTime(instance.getCurrentTime());
                setDuration(instance.getDuration());
                setMuted(instance.isMuted());
              }, 350);
            },
            onStateChange: ({ data }) => {
              if (disposed) return;
              setPlaying(data === 1);
              setBuffering(data === 3);
              if (data === 1) setNotice("");
            },
            onPlaybackRateChange: ({ data }) => {
              if (!disposed) setSpeed(data);
            },
            onAutoplayBlocked: () => {
              if (!disposed) {
                setBuffering(false);
                setNotice("Press play to start the video.");
              }
            },
            onError: fail,
          },
        });
      })
      .catch(fail);
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      window.clearInterval(poll);
      youtube.current = null;
      player?.destroy();
      container.replaceChildren();
    };
  }, [active, youtubeId, title, initiallyMuted]);

  function togglePlay() {
    setNotice("");
    if (youtubeId) {
      if (!active) {
        setActive(true);
        setBuffering(true);
      } else if (ready) {
        if (playing) youtube.current?.pauseVideo();
        else youtube.current?.playVideo();
      }
    } else if (native.current) {
      if (native.current.paused) {
        void native.current
          .play()
          .catch(() =>
            setNotice("Playback couldn’t start. Press play to try again."),
          );
      } else native.current.pause();
    }
  }

  function seek(value: number) {
    const next = Math.max(0, Math.min(duration, value));
    if (youtubeId) youtube.current?.seekTo(next, true);
    else if (native.current) native.current.currentTime = next;
    setTime(next);
  }

  function toggleMute() {
    if (youtubeId && youtube.current) {
      if (muted) youtube.current.unMute();
      else youtube.current.mute();
    } else if (native.current) native.current.muted = !muted;
    setMuted(!muted);
  }

  function cycleSpeed() {
    if (!rates.length) return;
    const next = rates[(rates.indexOf(speed) + 1) % rates.length];
    if (youtubeId) youtube.current?.setPlaybackRate(next);
    else if (native.current) native.current.playbackRate = next;
  }

  function toggleCaptions() {
    const tracks = native.current?.textTracks;
    if (!tracks?.length) return;
    for (const track of tracks)
      track.mode = captionsOn ? "disabled" : "showing";
    setCaptionsOn(!captionsOn);
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await frame.current?.requestFullscreen();
    } catch {
      setNotice("Fullscreen isn’t available in this browser.");
    }
  }

  async function togglePip() {
    try {
      if (document.pictureInPictureElement)
        await document.exitPictureInPicture();
      else await native.current?.requestPictureInPicture();
    } catch {
      setNotice("Picture-in-picture isn’t available for this video.");
    }
  }

  function keys(event: KeyboardEvent<HTMLDivElement>) {
    if (
      (event.target as HTMLElement).closest("input") ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    if (event.key === " " && (event.target as HTMLElement).closest("button, a"))
      return;
    switch (event.key.toLowerCase()) {
      case " ":
      case "k":
        event.preventDefault();
        togglePlay();
        break;
      case "arrowright":
        if (ready) {
          event.preventDefault();
          seek(time + 5);
        }
        break;
      case "arrowleft":
        if (ready) {
          event.preventDefault();
          seek(time - 5);
        }
        break;
      case "m":
        if (ready) {
          event.preventDefault();
          toggleMute();
        }
        break;
      case "f":
        if (canFullscreen) {
          event.preventDefault();
          void toggleFullscreen();
        }
        break;
    }
  }

  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;
  const PlayIcon = playing ? Pause : Play;
  return (
    // biome-ignore lint/a11y/useSemanticElements: A named, keyboard-focusable media region, not a document section.
    <div
      ref={frame}
      role="region"
      aria-label={`${title} video player`}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The player region supports standard video keyboard shortcuts.
      tabIndex={0}
      onKeyDown={keys}
      className={cn(
        "portfolio-video",
        youtubeId ? "portfolio-video-youtube" : "portfolio-video-native",
        className,
      )}
    >
      {!youtubeId && (
        <header className="pv-heading">
          <span className="pv-title">{title}</span>
          {watchUrl && (
            <a
              className="pv-chip pv-watch"
              aria-label="Watch on YouTube"
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                  x="1"
                  y="4"
                  width="22"
                  height="16"
                  rx="5"
                  fill="currentColor"
                />
                <path d="m10 8 6 4-6 4Z" fill="white" />
              </svg>
              <span>Watch on YouTube</span>
            </a>
          )}
        </header>
      )}
      <div className="pv-stage">
        {youtubeId ? (
          active ? (
            <div className="pv-embed" ref={mount} />
          ) : (
            <button
              type="button"
              className="pv-poster"
              onClick={togglePlay}
              aria-label={`Play ${title}`}
            >
              {thumbnail && (
                <Image
                  src={thumbnail}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 100vw, 720px"
                />
              )}
              <span className="pv-big-play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2 22 12 5 22Z" fill="currentColor" />
                </svg>
              </span>
            </button>
          )
        ) : (
          <video
            ref={native}
            src={src}
            poster={poster}
            preload="metadata"
            playsInline
            muted={initiallyMuted}
            loop={loop}
            aria-label={title}
            onClick={togglePlay}
            onLoadedMetadata={(event) => {
              setReady(true);
              setDuration(event.currentTarget.duration);
            }}
            onDurationChange={(event) =>
              setDuration(event.currentTarget.duration)
            }
            onPlay={() => {
              setPlaying(true);
              setNotice("");
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onWaiting={() => setBuffering(true)}
            onPlaying={() => setBuffering(false)}
            onCanPlay={() => setBuffering(false)}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
            onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
            onRateChange={(event) => setSpeed(event.currentTarget.playbackRate)}
            onError={() => {
              setError(
                "This video couldn’t load. You can open the video file directly.",
              );
              setBuffering(false);
            }}
          >
            {captionsSrc && (
              <track
                kind="captions"
                src={captionsSrc}
                srcLang="en"
                label="English"
              />
            )}
          </video>
        )}
        {!youtubeId && !playing && !error && (
          <button
            type="button"
            className="pv-native-play"
            onClick={togglePlay}
            aria-label={`Play ${title}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 2 22 12 5 22Z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>
      {!youtubeId && (
        <div className="pv-controls">
          <div className="pv-control-row">
            <button
              type="button"
              className="pv-chip pv-icon"
              aria-label={playing ? "Pause" : "Play"}
              title={playing ? "Pause (K)" : "Play (K)"}
              onClick={togglePlay}
              disabled={
                Boolean(error) || (Boolean(youtubeId) && active && !ready)
              }
            >
              {buffering ? (
                <LoaderCircle className="pv-spinner" aria-hidden="true" />
              ) : (
                <PlayIcon aria-hidden="true" fill="currentColor" />
              )}
            </button>
            <button
              type="button"
              className="pv-chip pv-icon"
              aria-label={muted ? "Unmute" : "Mute"}
              title="Mute / unmute (M)"
              aria-pressed={muted}
              onClick={toggleMute}
              disabled={!ready || Boolean(error)}
            >
              {muted ? (
                <VolumeX aria-hidden="true" />
              ) : (
                <Volume2 aria-hidden="true" />
              )}
            </button>
            <span className="pv-clock">
              {formatVideoTime(time)} <span>/</span> {formatVideoTime(duration)}
            </span>
            <div className="pv-secondary-controls">
              <button
                type="button"
                className="pv-chip pv-speed"
                aria-label={`Playback speed ${speed}×. Change speed`}
                title="Change playback speed"
                onClick={cycleSpeed}
                disabled={!ready || rates.length < 2 || Boolean(error)}
              >
                {speed}×
              </button>
              {captionsSrc && !youtubeId && (
                <button
                  type="button"
                  className="pv-chip pv-icon"
                  aria-label="Captions"
                  title="Toggle captions"
                  aria-pressed={captionsOn}
                  onClick={toggleCaptions}
                  disabled={!ready}
                >
                  <Captions aria-hidden="true" />
                </button>
              )}
              {canPip && !youtubeId && (
                <button
                  type="button"
                  className="pv-chip pv-icon pv-pip"
                  aria-label="Picture-in-picture"
                  title="Picture-in-picture"
                  aria-pressed={pip}
                  onClick={() => void togglePip()}
                  disabled={!ready}
                >
                  <PictureInPicture2 aria-hidden="true" />
                </button>
              )}
              {canFullscreen && (
                <button
                  type="button"
                  className="pv-chip pv-fullscreen"
                  aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
                  title="Toggle fullscreen (F)"
                  onClick={() => void toggleFullscreen()}
                >
                  {fullscreen ? (
                    <Minimize aria-hidden="true" />
                  ) : (
                    <Maximize aria-hidden="true" />
                  )}
                  <span>{fullscreen ? "Exit" : "Fullscreen"}</span>
                </button>
              )}
            </div>
          </div>
          <input
            className="pv-timeline"
            type="range"
            aria-label="Seek video"
            aria-valuetext={`${formatVideoTime(time)} of ${formatVideoTime(duration)}`}
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(time, duration || 1)}
            disabled={!ready || !duration || Boolean(error)}
            onChange={(event) => seek(Number(event.target.value))}
            style={{ "--pv-progress": `${progress}%` } as CSSProperties}
          />
        </div>
      )}
      {(notice || error) && (
        <div className="pv-message" aria-live="polite">
          <span>{error || notice}</span>
          {error && youtubeId && (
            <button
              type="button"
              className="pv-chip"
              onClick={() => {
                setActive(false);
                setReady(false);
                setError("");
                setBuffering(false);
              }}
            >
              <RotateCcw aria-hidden="true" />
              Try again
            </button>
          )}
          {error && (
            <a href={watchUrl ?? src} target="_blank" rel="noopener noreferrer">
              {youtubeId ? "Watch on YouTube ↗" : "Open video ↗"}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
