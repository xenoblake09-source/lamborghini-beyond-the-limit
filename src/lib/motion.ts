import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type Lenis from "lenis";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 1024px)";

/**
 * Every photograph opens along the same slanted cut. `t` is how far the
 * leading edge has travelled, in percent: 0 is closed and 130 is fully open.
 */
export const slash = (t: number) =>
  `polygon(-30% 0%, ${t}% 0%, ${t - 30}% 100%, -60% 100%)`;

/* ----------------------------------------------------------- Smooth scroll */

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const pauseScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
};

export const resumeScroll = () => {
  document.documentElement.style.overflow = "";
  lenis?.start();
};

export function scrollToTarget(target: string | number) {
  const reduced = !window.matchMedia(MOTION_OK).matches;

  if (lenis && !reduced) {
    lenis.scrollTo(target, {
      duration: 1.5,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    });
    return;
  }

  const top =
    typeof target === "number"
      ? target
      : (document.querySelector(target)?.getBoundingClientRect().top ?? 0) + window.scrollY;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

/**
 * True when the element takes part in layout. Some markup is swapped at the
 * desktop breakpoint, and a trigger on a hidden element would fire at once.
 */
export const isRendered = (el: Element) => el.getClientRects().length > 0;

/* ------------------------------------------------- Shared section behaviour */

/**
 * Wires up the declarative motion attributes inside a section:
 *
 *   data-title       heading letters rise out of a mask
 *   data-lines       text rises line by line
 *   data-slash       image opens along the slanted cut and settles
 *   data-parallax    element drifts against the scroll; the value is the
 *                    travel as a percentage of its own height
 *
 * Nothing here runs when the visitor prefers reduced motion, so the
 * unanimated markup is always the finished state.
 */
export function useSectionMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const all = (selector: string) =>
        gsap.utils.toArray<HTMLElement>(root.querySelectorAll(selector)).filter(isRendered);

      const mm = gsap.matchMedia();

      mm.add({ ok: MOTION_OK, desktop: DESKTOP }, (context) => {
        const { ok, desktop } = context.conditions as { ok: boolean; desktop: boolean };
        if (!ok) return;

        all("[data-title]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars", mask: "chars" });
          gsap.from(split.chars, {
            yPercent: 105,
            duration: 1.3,
            ease: "expo.out",
            stagger: 0.035,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        all("[data-lines]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        all("[data-slash]").forEach((el) => {
          const inner = el.querySelector("[data-settle]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
          const edge = { t: 0 };
          tl.to(edge, {
            t: 130,
            duration: 1.5,
            ease: "expo.inOut",
            onStart: () => gsap.set(el, { willChange: "clip-path" }),
            onUpdate: () => {
              el.style.clipPath = slash(edge.t);
            },
            onComplete: () => gsap.set(el, { clearProps: "clipPath,willChange" }),
          });
          if (inner) {
            tl.from(inner, { scale: 1.25, duration: 1.9, ease: "expo.out" }, 0.25);
          }
          el.style.clipPath = slash(0);
        });

        all("[data-parallax]").forEach((el) => {
          const travel = Number(el.dataset.parallax) * (desktop ? 1 : 0.5);
          gsap.fromTo(
            el,
            { yPercent: -travel },
            {
              yPercent: travel,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        return () => {
          all("[data-slash]").forEach((el) => {
            el.style.clipPath = "";
          });
        };
      });
    },
    { scope },
  );
}
