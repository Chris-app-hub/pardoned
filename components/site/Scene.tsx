"use client";

import { useEffect, useRef, useState } from "react";

/** Phone frame around an animated preview. It moves only while on screen, and has a pause button. */
export default function Scene({ alt, play, pause, children }: { alt: string; play: string; pause: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const stopped = useRef(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    // People who ask for less motion start it themselves.
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && !stopped.current), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-scene data-playing={on} className="relative">
      <div role="img" aria-label={alt}>
        <div aria-hidden="true" className="screen-frame">{children}</div>
      </div>
      <button
        type="button"
        onClick={() => { stopped.current = on; setOn(!on); }}
        aria-label={on ? pause : play}
        className="absolute -bottom-3 -right-3 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-md transition-transform hover:scale-105"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          {on ? <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" /> : <path d="M5 2.5v13l10.5-6.5z" />}
        </svg>
      </button>
    </div>
  );
}
