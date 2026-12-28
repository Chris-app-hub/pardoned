/**
 * Runs one animated phone preview. It starts from the beginning each time it
 * comes into view, stops when it leaves, and a tap on the phone stops or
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

  const io = new IntersectionObserver(
    ([e]) => {
      if (stopped) return;
      if (!e.isIntersecting) {
        // Gone: rewind to the first moment, ready for next time.
        set("off");
        void el.offsetWidth;
        el.dataset.playing = "false";
      } else if (e.intersectionRatio >= 0.45 && !moving) set("true");
    },
    { threshold: [0, 0.45] }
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
