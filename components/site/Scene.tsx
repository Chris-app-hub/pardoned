"use client";

import { useEffect, useRef, useState } from "react";
import { startScene } from "@/lib/scene";

/** Phone frame around an animated preview. Tapping the phone stops or starts it. */
export default function Scene({ alt, play, pause, children }: { alt: string; play: string; pause: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof startScene> | null>(null);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const s = startScene(ref.current, setMoving);
    scene.current = s;
    return () => s.stop();
  }, []);

  return (
    <div ref={ref} data-scene data-playing="off" className="relative">
      <div role="img" aria-label={alt}>
        <div aria-hidden="true" className="screen-frame">{children}</div>
      </div>
      <button type="button" onClick={() => scene.current?.toggle()} aria-label={moving ? pause : play} className="absolute inset-0 rounded-[44px]" />
    </div>
  );
}
