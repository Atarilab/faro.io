import { useEffect, useRef, useState } from "react";

/** A montage entry: a plain URL (plays from 0) or a URL with a start time (seconds). */
export type HeroClip = string | { src: string; start?: number };

interface HeroMontageProps {
  /** Ordered list of clips to cycle through. */
  clips: HeroClip[];
}

function normalize(clip: HeroClip): { src: string; start: number } {
  return typeof clip === "string"
    ? { src: clip, start: 0 }
    : { src: clip.src, start: clip.start ?? 0 };
}

/**
 * Cinematic background for the hero. Each video plays once, from its configured
 * start time through its natural end, before the next video begins. After the
 * final video, the sequence starts again from the first one.
 */
export function HeroMontage({ clips }: HeroMontageProps) {
  const [reduced, setReduced] = useState(false);
  const aRef = useRef<HTMLVideoElement>(null);
  const bRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced || clips.length === 0) return;
    const a = aRef.current;
    const b = bRef.current;
    if (!a || !b) return;

    let curClip = 0;
    let activeIsA = true;
    let inView = true;
    let waitingFor: HTMLVideoElement | null = null;

    const loadClip = (video: HTMLVideoElement, index: number) => {
      const { src, start } = normalize(clips[index]);
      video.dataset.start = String(start);
      video.src = src;
      video.load();
    };

    const onMetadata = (event: Event) => {
      const video = event.currentTarget as HTMLVideoElement;
      const start = Number(video.dataset.start ?? 0);
      if (start > 0) video.currentTime = start;
      if (video.classList.contains("is-active") && inView) {
        video.play().catch(() => {});
      }
    };

    const switchToNext = () => {
      const outgoing = activeIsA ? a : b;
      const incoming = activeIsA ? b : a;

      incoming.play().then(() => {
        incoming.classList.add("is-active");
        outgoing.classList.remove("is-active");
        activeIsA = !activeIsA;
        curClip = (curClip + 1) % clips.length;

        const following = (curClip + 1) % clips.length;
        loadClip(outgoing, following);
      }).catch(() => {});
    };

    const onEnded = () => {
      if (clips.length === 1) {
        loadClip(a, 0);
        return;
      }

      const incoming = activeIsA ? b : a;
      if (incoming.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        switchToNext();
      } else {
        waitingFor = incoming;
        incoming.addEventListener("canplay", switchToNext, { once: true });
      }
    };

    a.classList.add("is-active");
    b.classList.remove("is-active");
    a.addEventListener("loadedmetadata", onMetadata);
    b.addEventListener("loadedmetadata", onMetadata);
    a.addEventListener("ended", onEnded);
    b.addEventListener("ended", onEnded);
    loadClip(a, 0);
    if (clips.length > 1) loadClip(b, 1);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          (activeIsA ? a : b).play().catch(() => {});
        } else {
          a.pause();
          b.pause();
        }
      },
      { threshold: 0.04 }
    );
    if (containerRef.current) io.observe(containerRef.current);

    return () => {
      io.disconnect();
      a.pause();
      b.pause();
      if (waitingFor) waitingFor.removeEventListener("canplay", switchToNext);
      a.removeEventListener("loadedmetadata", onMetadata);
      b.removeEventListener("loadedmetadata", onMetadata);
      a.removeEventListener("ended", onEnded);
      b.removeEventListener("ended", onEnded);
    };
  }, [reduced, clips]);

  return (
    <div className="hero-montage" ref={containerRef} aria-hidden>
      {reduced ? (
        <div className="hero-montage__poster" />
      ) : (
        <>
          <video
            ref={aRef}
            className="hero-montage__layer is-active"
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
          />
          <video
            ref={bRef}
            className="hero-montage__layer"
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
          />
        </>
      )}
      <div className="hero-scrim" />
    </div>
  );
}
