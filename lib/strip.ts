/**
 * Moves the photo strip. It drifts on its own, speeds up a little while the
 * page scrolls, and people can drag, swipe, use the arrows or the keyboard.
 * After someone moves it, it waits a moment and then drifts again.
 * The list is printed twice, so it can loop forever in both directions.
 */
const DRIFT = 45; // pixels per second
const WAIT = 2500; // milliseconds to rest after someone moves it
const EASE = 2.4; // how fast it settles back to its own speed

export function startStrip(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>("[data-track]");
  const list = track?.firstElementChild as HTMLElement | null;
  if (!track || !list) return { nudge: () => {}, stop: () => {} };

  let x = 0;
  let speed = -DRIFT;
  let restUntil = 0;
  let drag: { at: number; time: number } | null = null;
  let frame = 0;
  let last = 0;
  let lastScroll = window.scrollY;
  const still = () => root.dataset.paused === "true";
  const rest = () => { restUntil = performance.now() + WAIT; };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!drag) {
      const cruise = still() || now < restUntil ? 0 : -DRIFT;
      speed += (cruise - speed) * (1 - Math.exp(-EASE * dt));
      x += speed * dt;
    }
    const w = list.offsetWidth;
    if (w) x = ((x % w) - w) % w;
    track.style.transform = `translate3d(${x}px, 0, 0)`;
    frame = requestAnimationFrame(tick);
  };

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag = { at: e.clientX, time: e.timeStamp };
    speed = 0;
    root.setPointerCapture(e.pointerId);
    root.dataset.drag = "";
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    const by = e.clientX - drag.at;
    const dt = Math.max(1, e.timeStamp - drag.time) / 1000;
    x += by;
    speed = Math.max(-2600, Math.min(2600, speed * 0.3 + (by / dt) * 0.7));
    drag = { at: e.clientX, time: e.timeStamp };
  };
  const up = (e: PointerEvent) => {
    if (!drag) return;
    // Held still before letting go: stay there. Flicked: keep gliding.
    if (e.timeStamp - drag.time > 90) speed = 0;
    drag = null;
    delete root.dataset.drag;
    rest();
  };
  const wheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    x -= e.deltaX;
    speed = 0;
    rest();
  };
  const nudge = (cards: number) => {
    const card = (list.firstElementChild as HTMLElement).offsetWidth + 16;
    speed = -cards * card * EASE;
    rest();
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    nudge(e.key === "ArrowRight" ? 1 : -1);
  };
  const scroll = () => {
    const by = Math.abs(window.scrollY - lastScroll);
    lastScroll = window.scrollY;
    if (!drag && !still() && performance.now() > restUntil) speed = Math.max(-420, speed - by * 1.1);
  };

  // Photos that are still loading fade in over their blurry copy.
  root.querySelectorAll("img").forEach((img) => {
    if (img.complete) return;
    img.style.opacity = "0";
    img.style.transition = "opacity 0.6s ease";
    const show = () => { img.style.opacity = "1"; };
    img.addEventListener("load", show, { once: true });
    img.addEventListener("error", show, { once: true });
  });

  // Rests while off screen.
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }, { rootMargin: "100px" });
  io.observe(root);

  root.addEventListener("pointerdown", down);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerup", up);
  root.addEventListener("pointercancel", up);
  root.addEventListener("wheel", wheel, { passive: false });
  root.addEventListener("keydown", key);
  window.addEventListener("scroll", scroll, { passive: true });

  return {
    nudge,
    stop() {
      cancelAnimationFrame(frame);
      io.disconnect();
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    },
  };
}
