import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { officialPage } from "../data/carData";
import {
  DESKTOP,
  gsap,
  isRendered,
  MOTION_OK,
  scrollToTarget,
  SplitText,
  useGSAP,
} from "../lib/motion";
import { Magnetic, solidButton } from "./ui/Magnetic";
import { Photo } from "./ui/Photo";

export function FinalSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // DESKTOP is listed so this re-runs when the line breaks change
      mm.add({ ok: MOTION_OK, desktop: DESKTOP }, (context) => {
        if (!context.conditions?.ok) return;

        // The line gains light and weight letter by letter as you scroll
        const lines = gsap.utils.toArray<HTMLElement>(".final-line").filter(isRendered);
        const letters = SplitText.create(lines, { type: "words,chars" }).chars as HTMLElement[];

        // Hold every letter at its finished width so it grows in place
        const widths = letters.map((letter) => letter.getBoundingClientRect().width);
        const size = parseFloat(getComputedStyle(lines[0]).fontSize);
        letters.forEach((letter, index) => {
          letter.style.width = `${widths[index] / size}em`;
          letter.style.textAlign = "center";
        });

        gsap.fromTo(
          letters,
          { color: "#2b2b2b", fontWeight: 200 },
          {
            color: "#ffffff",
            fontWeight: 800,
            ease: "none",
            duration: 0.5,
            stagger: 0.09,
            scrollTrigger: {
              trigger: ".final-title",
              start: "top 78%",
              end: "bottom 42%",
              scrub: 0.4,
            },
          },
        );

        // The car pulls into frame, on its way out
        gsap.from(".final-car", {
          xPercent: 16,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".final-frame",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });

        gsap.from(".final-action", {
          opacity: 0,
          y: 24,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".final-actions", start: "top 94%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="final-title"
      className="relative overflow-hidden bg-ink pt-40 lg:pt-64"
    >
      <h2
        id="final-title"
        aria-label="The future is not waiting."
        className="final-title type-mass gutter relative z-(--z-raised) text-[30.6vw] leading-[0.8] lg:text-[25.6vw]"
      >
        {/* Three lines on small screens, two on large */}
        <span aria-hidden className="lg:hidden">
          {["The future", "is not", "waiting."].map((line) => (
            <span key={line} className="final-line block whitespace-nowrap">
              {line}
            </span>
          ))}
        </span>
        <span aria-hidden className="hidden lg:block">
          {["The future is", "not waiting."].map((line) => (
            <span key={line} className="final-line block whitespace-nowrap">
              {line}
            </span>
          ))}
        </span>
      </h2>

      <div className="relative -mt-[14vw] lg:-mt-[17vw]">
        <div className="final-frame relative aspect-[4/5] overflow-hidden sm:aspect-[4/3]">
          <div className="final-car absolute inset-0 origin-right">
            <Photo
              name="final"
              alt="Yellow Revuelto from the rear, driving out of the light and out of the frame"
              className="object-[72%_50%]"
            />
            {/* Softens the photograph's left edge while it slides into place */}
            <div
              aria-hidden
              className="absolute inset-y-0 -left-px w-1/4 bg-linear-to-r from-ink to-transparent"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink to-transparent"
          />
        </div>
        <div className="final-actions gutter relative flex flex-wrap items-center gap-x-8 gap-y-4 lg:absolute lg:inset-x-0 lg:bottom-12">
          <div className="final-action">
            <Magnetic>
              <button type="button" onClick={() => scrollToTarget(0)} className={solidButton}>
                Watch it again
                <ArrowUp
                  size={18}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-y-1"
                />
              </button>
            </Magnetic>
          </div>
          <div className="final-action">
            <Magnetic>
              <a
                href={officialPage}
                target="_blank"
                rel="noreferrer"
                className="type-label group inline-flex min-h-12 items-center gap-2 text-paper"
              >
                <span className="bg-linear-to-r from-giallo to-giallo bg-[length:100%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 ease-(--ease-out-expo) group-hover:bg-[length:0%_2px]">
                  See the real one at lamborghini.com
                </span>
                <ArrowUpRight size={18} strokeWidth={2} aria-hidden />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
