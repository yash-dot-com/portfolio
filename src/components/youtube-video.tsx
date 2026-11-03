import { PreviewLink } from "@/components/preview-link";

export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  if (!/^[\w-]{11}$/.test(id)) return null;
  return (
    <figure className="youtube-video">
      <div className="youtube-player">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&controls=1&fs=0&iv_load_policy=3`}
          title={title}
          width="640"
          height="360"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption>
        <span>{title}</span>
        <PreviewLink
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube
        </PreviewLink>
      </figcaption>
    </figure>
  );
}
