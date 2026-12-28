"use client";

import { useEffect, useRef, useState } from "react";
import Device from "./Device";

interface Props {
  /** File name in /public/video without extension. */
  video: string;
  alt: string;
  play: string;
  pause: string;
  className?: string;
}

/** A phone playing a silent recording of the app. Plays only while on screen. Tapping the phone stops or starts it. */
export default function Phone({ video, alt, play, pause, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // iPhones only start a video by themselves if it is muted from the start.
    v.muted = true;
    v.defaultMuted = true;
    let seen = false;
    // Low Power Mode blocks videos until the first touch.
    const retry = () => {
      if (seen && !stopped.current && v.paused) v.play().catch(() => {});
    };
    document.addEventListener("touchend", retry, { passive: true });
    // People who ask for less motion start it themselves.
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        if (seen && !stopped.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      document.removeEventListener("touchend", retry);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={`relative ${className}`}>
      <Device>
        <video
          ref={ref}
          className="absolute inset-x-0 bottom-0 block w-full object-cover"
          style={{ aspectRatio: "540 / 1102" }}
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
      </Device>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pause : play}
        className="absolute inset-0 rounded-[44px]"
      />
    </div>
  );
}
