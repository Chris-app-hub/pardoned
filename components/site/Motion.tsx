"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

/**
 * All scroll effects in one place. Marks used in the page:
 *   data-reveal  fades up the first time it is seen
 *   data-route   the dashed line that draws as you scroll
 * Nothing runs for people who ask for less motion, and without JavaScript
 * everything is simply visible.
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        // Leave alone what is already on screen, so nothing blinks.
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-route]").forEach((el) => {
        gsap.fromTo(
          el,
          { "--route": "0%" },
          {
            "--route": "100%",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 65%", scrub: 0.6 },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
