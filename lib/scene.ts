/**
 * Runs one animated phone preview. It starts from the beginning each time it
 * is in view, stops when it leaves, and a tap on the phone stops or
 * starts it. People who ask for less motion start it themselves.
 *
 * data-playing: "true" moving, "false" stopped where it is, "off" finished screen.
 */
export function startScene(el: HTMLElement, onChange: (moving: boolean) => void) {
  let stopped = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let moving = false;
  const set = (state: "true" | "false" | "off") => {
    el.dataset.playing = state;
    moving = state === "true";
    onChange(moving);
  };

  // On a phone wait until almost the whole device shows below the top bar.
  // A screen too short for it (sideways) counts when the device fills most of it.
  const need = window.matchMedia("(max-width: 767px)").matches ? 0.85 : 0.45;
  const io = new IntersectionObserver(
    ([e]) => {
      if (stopped) return;
      if (!e.isIntersecting) {
        // Gone: rewind to the first moment, ready for next time.
        set("off");
        void el.offsetWidth;
        el.dataset.playing = "false";
      } else if (!moving && (e.intersectionRatio >= need || e.intersectionRect.height >= (e.rootBounds?.height ?? Infinity) * 0.85)) set("true");
    },
    { rootMargin: "-72px 0px 0px", threshold: [0, 0.3, 0.45, 0.6, 0.75, 0.85, 1] }
  );
  io.observe(el);

  return {
    toggle() {
      stopped = moving;
      set(moving ? "false" : "true");
    },
    stop: () => io.disconnect(),
  };
}
