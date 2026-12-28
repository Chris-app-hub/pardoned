import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

/**
 * All scroll effects in one place. Marks used in the page:
 *   data-open    opening scene, gets --p from 0 to 1 (see globals.css)
 *   data-stage   inside it, follows the mouse
 *   data-words   heading whose words rise one by one
 *   data-reveal  fades up the first time it is seen
 *   data-tilt    phone that swings flat as it arrives
 *   data-ticket  offer ticket that drops in
 *   data-route   the dashed line that draws as you scroll
 *   data-strip   photo strip that leans with the scroll speed
 * Nothing runs for people who ask for less motion.
 */
export function startMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const all = (q: string) => gsap.utils.toArray<HTMLElement>(q);
  const below = (el: HTMLElement) => el.getBoundingClientRect().top > window.innerHeight;
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const cleanup: (() => void)[] = [];

    all("[data-open]").forEach((el) => {
      gsap.fromTo(el, { "--p": 0 }, {
        "--p": 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7 },
      });
    });

    if (window.matchMedia("(hover: hover)").matches) {
      all("[data-stage]").forEach((el) => {
        const move = (e: PointerEvent) =>
          gsap.to(el, {
            "--mx": (e.clientX / window.innerWidth) * 2 - 1,
            "--my": (e.clientY / window.innerHeight) * 2 - 1,
            duration: 0.9,
            ease: "power2.out",
            overwrite: true,
          });
        el.addEventListener("pointermove", move);
        cleanup.push(() => el.removeEventListener("pointermove", move));
      });
    }

    const seen = (el: HTMLElement) => ({ trigger: el, start: "top 88%", once: true });

    all("[data-words]").filter(below).forEach((el) => {
      const split = new SplitText(el, { type: "words", mask: "words" });
      gsap.from(split.words, { yPercent: 115, rotate: 5, duration: 0.9, stagger: 0.07, ease: "power4.out", scrollTrigger: seen(el) });
      cleanup.push(() => split.revert());
    });

    all("[data-reveal]").filter(below).forEach((el) => {
      gsap.from(el, { opacity: 0, y: 40, duration: 0.9, ease: "power3.out", scrollTrigger: seen(el) });
    });

    all("[data-tilt]").forEach((el) => {
      const side = Number(el.dataset.tilt);
      gsap.fromTo(
        el,
        { rotateY: side * -38, rotateX: 14, rotate: side * 7, y: 90, scale: 0.86, transformPerspective: 1100 },
        { rotateY: 0, rotateX: 0, rotate: 0, y: 0, scale: 1, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 100%", end: "top 35%", scrub: 0.6 } }
      );
    });

    all("[data-ticket]").filter(below).forEach((el, i) => {
      gsap.from(el, { opacity: 0, y: 120, rotate: i ? 9 : -9, duration: 1.1, delay: i * 0.12, ease: "back.out(1.5)", scrollTrigger: seen(el) });
    });

    all("[data-route]").forEach((el) => {
      gsap.fromTo(el, { "--route": "0%" }, {
        "--route": "100%",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 65%", scrub: 0.6 },
      });
    });

    all("[data-strip]").forEach((el) => {
      const lean = gsap.quickTo(el, "skewX", { duration: 0.5, ease: "power3" });
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (st) => lean(gsap.utils.clamp(-7, 7, st.getVelocity() / -260)),
      });
      const settle = () => void lean(0);
      ScrollTrigger.addEventListener("scrollEnd", settle);
      cleanup.push(() => ScrollTrigger.removeEventListener("scrollEnd", settle));
    });

    return () => cleanup.forEach((f) => f());
  });

  return () => mm.revert();
}
