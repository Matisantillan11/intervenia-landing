import type { RefObject } from "react";
import { EASE, MOTION_OK, ScrollTrigger, gsap, useGSAP } from "~/utils/motion";

/**
 * Animates the page's scroll-driven motion inside `scope`: every
 * `[data-reveal]` fades and lifts in as it enters the viewport (batched, so
 * siblings stagger), and every `[data-progress]` bar fills as its parent
 * scrolls past. Nothing runs under `prefers-reduced-motion`.
 *
 * @param scope - The element whose descendants are animated.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        // Opacity, not autoAlpha: hidden-by-visibility content would drop out of the Tab order.
        gsap.set(items, { opacity: 0, y: 32 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: EASE,
              stagger: 0.09,
              overwrite: true,
            }),
        });

        for (const bar of gsap.utils.toArray<HTMLElement>("[data-progress]")) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: bar.parentElement,
                start: "top 80%",
                end: "bottom 55%",
                scrub: 0.6,
              },
            },
          );
        }
      });
    },
    { scope },
  );
}
