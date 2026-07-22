import { LazyVideo } from "@/components/ui/lazy-video";

interface VideoTileProps {
  src: string;
  onExpand: (src: string) => void;
}

/**
 * A single rounded, click-to-expand video tile.
 * Shares the .video-shell styling used inside the task cards.
 */
export function VideoTile({ src, onExpand }: VideoTileProps) {
  return (
    <div className="video-shell" onClick={() => onExpand(src)}>
      <button
        type="button"
        className="video-shell__expand"
        aria-label="Expand video"
        onClick={(e) => {
          e.stopPropagation();
          onExpand(src);
        }}
      >
        ⤢
      </button>
      <LazyVideo src={src} controls={false} />
    </div>
  );
}
