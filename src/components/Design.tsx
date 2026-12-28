import { useRef, useState } from "react";
import { designStudies } from "../data/carData";
import {
  DESKTOP,
  gsap,
  MOTION_OK,
  ScrollTrigger,
  scrollToTarget,
  slash,
  useGSAP,
  useSectionMotion,
} from "../lib/motion";
import { cn } from "../utils/cn";
import { Photo, RevealPhoto } from "./ui/Photo";

const last = designStudies.length - 1;

export function Design() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useSectionMotion(root);

  // Desktop: the panel sticks while each study cuts across the one before it
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: DESKTOP, ok: MOTION_OK }, (context) => {
        const { desktop, ok } = context.conditions as { desktop: boolean; ok: boolean };
        if (!desktop) return;

        const layers = gsap.utils.toArray<HTMLElement>(".study-layer");
        const paint = (position: number) => {
          layers.forEach((layer, index) => {
            if (index === 0) return;
            // Hold on each study, then cut to the next over the last 45% of the step
            const step = gsap.utils.clamp(0, 1, (position - (index - 1) - 0.55) / 0.45);
            const shown = ok ? step : Math.round(step);
            layer.style.visibility = shown === 0 ? "hidden" : "visible";
            layer.style.clipPath = shown === 1 ? "none" : slash(shown * 130);
            const image = layer.firstElementChild as HTMLElement;
            image.style.transform = shown === 1 || !ok ? "" : `scale(${1.18 - shown * 0.18})`;
          });
          setActive(Math.min(last, Math.round(position - 0.27 > 0 ? position - 0.27 : 0)));
        };

        paint(0);
        trigger.current = ScrollTrigger.create({
          trigger: ".study-track",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => paint(self.progress * last),
          onRefresh: (self) => paint(self.progress * last),
        });

        return () => {
          trigger.current = null;
          layers.forEach((layer) => {
            layer.removeAttribute("style");
            (layer.firstElementChild as HTMLElement).removeAttribute("style");
          });
        };
      });
    },
    { scope: root },
  );

  const jumpTo = (index: number) => {
    const st = trigger.current;
    if (!st) return;
    scrollToTarget(st.start + ((st.end - st.start) * index) / last + 2);
  };

  return (
    <section ref={root} id="design" aria-labelledby="design-title" className="bg-ink">
      <div className="gutter grid gap-10 pt-20 pb-20 lg:grid-cols-12 lg:items-end lg:pt-28 lg:pb-28">
        <h2
          id="design-title"
          data-title
          className="type-mass section-title -ml-[0.03em] lg:col-span-7"
        >
          Design
        </h2>
        <p data-lines className="type-wide max-w-[24ch] text-[clamp(1.375rem,2.1vw,2.125rem)] lg:col-span-5">
          Five studies in silver. Take the colour away and the shape has to do the work.
        </p>
      </div>

      {/* Desktop */}
      <div className="study-track relative hidden lg:block" style={{ height: `${last * 85 + 100}vh` }}>
        <div className="sticky top-0 flex h-screen overflow-hidden">
          <div className="gutter flex w-[54%] flex-col justify-between pt-28 pb-12">
            <ol>
              {designStudies.map(({ title }, index) => (
                <li key={title}>
                  <button
                    type="button"
                    onClick={() => jumpTo(index)}
                    aria-current={active === index ? "true" : undefined}
                    className={cn(
                      "type-mass block py-[0.07em] text-left text-[min(6.3vw,12.2svh)] transition-[color,translate] duration-700 ease-(--ease-out-expo)",
                      active === index
                        ? "translate-x-0 text-paper"
                        : "text-silver/50 hover:text-silver",
                    )}
                  >
                    {title}
                  </button>
                </li>
              ))}
            </ol>
            <div className="relative h-32 max-w-[44ch]">
              {designStudies.map(({ title, text }, index) => (
                <p
                  key={title}
                  className={cn(
                    "absolute inset-x-0 bottom-0 text-lg text-silver transition-[opacity,translate] duration-500 ease-(--ease-out-expo)",
                    active === index
                      ? "translate-y-0 opacity-100 delay-150"
                      : "invisible translate-y-3 opacity-0",
                  )}
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="relative w-[46%] overflow-hidden bg-coal">
            {designStudies.map(({ image, alt }) => (
              <div key={image} className="study-layer absolute inset-0">
                <div className="h-full w-full">
                  <Photo name={image} alt={alt} sizes="46vw" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet and mobile */}
      <ol className="grid gap-20 pb-8 sm:grid-cols-2 sm:gap-x-6 sm:px-6 lg:hidden">
        {designStudies.map(({ image, title, text, alt }, index) => (
          <li key={title} className={cn(index === 0 && "sm:col-span-2")}>
            <RevealPhoto
              name={image}
              alt={alt}
              sizes="(min-width: 640px) 50vw, 100vw"
              frame={index === 0 ? "aspect-[4/5] sm:aspect-[3/2]" : "aspect-[4/5]"}
              parallax={4}
            />
            <div className="px-5 sm:px-0">
              <h3 className="type-mass mt-6 text-[clamp(2.75rem,13vw,4rem)] leading-[0.9]">{title}</h3>
              <p className="mt-4 max-w-[40ch] text-lg text-silver">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
