import { VideoPlayer } from "@/components/video-player";

export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  if (!/^[\w-]{11}$/.test(id)) return null;
  return (
    <figure className="youtube-video">
      <VideoPlayer youtubeId={id} title={title} />
    </figure>
  );
}
