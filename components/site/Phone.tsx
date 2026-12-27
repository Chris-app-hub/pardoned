"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  /** File name in /public/video without extension. */
  video: string;
  alt: string;
  play: string;
  pause: string;
  className?: string;
}

/** A phone playing a silent recording of the app. Plays only while on screen. */
export default function Phone({ video, alt, play, pause, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // People who ask for less motion start it themselves.
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={`relative rounded-[44px] bg-ink p-2.5 shadow-[0_30px_60px_-20px_rgba(11,61,46,0.55)] ${className}`}>
      <video
        ref={ref}
        className="block aspect-[540/1168] w-full rounded-[34px] bg-sand object-cover"
        poster={`/video/${video}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`/video/${video}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pause : play}
        className="absolute -bottom-3 -right-3 grid size-12 cursor-pointer place-items-center rounded-full bg-sand text-deep shadow-md transition-transform hover:scale-105"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" /> : <path d="M5 2.5v13l10.5-6.5z" />}
        </svg>
      </button>
    </div>
  );
}
