import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { DESKTOP, gsap, MOTION_OK, scrollToTarget, useGSAP } from "../lib/motion";
import { Magnetic } from "./ui/Magnetic";
import { Photo } from "./ui/Photo";

const carSizes = "(min-width: 1024px) 72vw, (min-width: 640px) 118vw, 162vw";

/** Resolves when the car has decoded, or after a short wait on slow networks. */
const whenDecoded = (img: HTMLImageElement | null) =>
  Promise.race([
    img?.decode().catch(() => undefined) ?? Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ]);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const section = root.current;
      if (!section || !contextSafe) return;
      const mm = gsap.matchMedia();

      mm.add({ ok: MOTION_OK, desktop: DESKTOP }, (context) => {
        const { ok, desktop } = context.conditions as { ok: boolean; desktop: boolean };
        if (!ok) return;

        const lit = section.querySelector<HTMLElement>(".hero-lit")!;
        const landed = window.scrollY > window.innerHeight * 0.5;

        /* ---- Entrance: black shape against white type, then the lights come on ---- */
        const intro = gsap.timeline({ paused: true });
        lit.classList.remove("is-lit");
        gsap.set(lit, { "--sweep": "0%" });

        intro
          .from(".hero-letter", {
            yPercent: 112,
            duration: 1.5,
            ease: "expo.out",
            stagger: { each: 0.045, from: "center" },
          })
          .from(".hero-car", { xPercent: 7, duration: 2.6, ease: "expo.out" }, 0.2)
          .to(lit, { "--sweep": "140%", duration: 1.7, ease: "power2.inOut" }, 1)
          .from(".hero-backdrop", { opacity: 0, duration: 1.8, ease: "power2.out" }, 1.1)
          .from(
            ".hero-name-letter",
            {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.04,
            },
            1.25,
          )
          .from(
            ".hero-name",
            { fontStretch: "50%", fontWeight: 200, duration: 1.7, ease: "expo.inOut" },
            1.25,
          )
          .from(".hero-aside", { opacity: 0, y: 18, duration: 1, ease: "expo.out", stagger: 0.1 }, 2)
          .call(() => lit.classList.add("is-lit"), undefined, 2.75);

        let cancelled = false;
        if (landed) {
          intro.progress(1);
        } else {
          whenDecoded(section.querySelector<HTMLImageElement>(".hero-lit img")).then(() => {
            if (!cancelled) intro.play();
          });
        }

        /* ---- Leaving: the type lifts away while the car comes towards you ---- */
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
          })
          .to(".hero-type-drift", { yPercent: -34 }, 0)
          .to(".hero-car-drift", { yPercent: desktop ? 20 : 12, scale: desktop ? 1.12 : 1.06 }, 0)
          .to(".hero-foot", { yPercent: -60, opacity: 0, duration: 0.3 }, 0)
          .to(".hero-shade", { opacity: 1, duration: 0.35 }, 0.15);

        /* ---- Depth on mouse move ---- */
        let onMove: ((event: PointerEvent) => void) | undefined;
        if (desktop && window.matchMedia("(pointer: fine)").matches) {
          const carX = gsap.quickTo(".hero-car-depth", "x", { duration: 1.1, ease: "power3.out" });
          const carY = gsap.quickTo(".hero-car-depth", "y", { duration: 1.1, ease: "power3.out" });
          const typeX = gsap.quickTo(".hero-type-depth", "x", { duration: 1.4, ease: "power3.out" });
          onMove = contextSafe((event: PointerEvent) => {
            const dx = event.clientX / window.innerWidth - 0.5;
            const dy = event.clientY / window.innerHeight - 0.5;
            carX(dx * -26);
            carY(dy * -12);
            typeX(dx * 16);
          }) as (event: PointerEvent) => void;
          section.addEventListener("pointermove", onMove);
        }

        return () => {
          cancelled = true;
          lit.classList.add("is-lit");
          if (onMove) section.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="hero-stage relative h-[100svh] min-h-[36rem] overflow-hidden bg-ink"
    >
      <h1 className="sr-only">Lamborghini Revuelto: Beyond the Limit</h1>

      <div aria-hidden className="hero-backdrop absolute inset-0" />

      {/* The name, set behind the car */}
      <div
        aria-hidden
        className="hero-type-drift absolute inset-x-0 top-(--type-top)"
      >
        <div className="hero-type-depth overflow-hidden">
          <div className="hero-type type-mass flex justify-center whitespace-nowrap text-paper">
            {"LAMBORGHINI".split("").map((letter, index) => (
              <span key={index} className="hero-letter inline-block">
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* The car */}
      <div className="hero-car-drift absolute top-(--car-top) left-(--car-x) w-(--car) -translate-x-1/2">
        <div className="hero-car-depth">
          <div className="hero-car relative aspect-[2414/1174]">
            <svg
              aria-hidden
              viewBox="0 0 1000 487"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <filter id="ground" x="-20%" y="-20%" width="140%" height="160%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
              </defs>
              <path
                d="M8 270 L250 455 L330 492 L620 500 L985 440 L960 380 L300 340 Z"
                fill="#000"
                filter="url(#ground)"
              />
            </svg>
            <div aria-hidden className="hero-silhouette absolute inset-0">
              <Photo name="hero-car" alt="" sizes={carSizes} priority className="object-contain" />
            </div>
            <div className="hero-lit is-lit absolute inset-0">
              <Photo
                name="hero-car"
                alt="Yellow Lamborghini Revuelto seen from the front corner"
                sizes={carSizes}
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="hero-shade pointer-events-none absolute inset-0 bg-ink opacity-0" />

      {/* Model name, tagline and scroll cue */}
      <div className="hero-foot gutter absolute inset-x-0 bottom-6 flex flex-col gap-5 lg:bottom-9 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p
            aria-hidden
            className="hero-name type-mass overflow-hidden whitespace-nowrap text-[35vw] leading-[0.74] text-giallo sm:text-[30vw] lg:text-[clamp(3.5rem,5.4vw,8.5rem)] lg:font-semibold lg:leading-[0.8] lg:[font-stretch:125%]"
          >
            {"REVUELTO".split("").map((letter, index) => (
              <span key={index} className="hero-name-letter inline-block">
                {letter}
              </span>
            ))}
          </p>
          <p className="hero-aside type-wide mt-4 text-[min(4.3vw,1.0625rem)] lg:text-[clamp(1.0625rem,1.5vw,1.5rem)] text-paper">
            Beyond the limit. Beyond the ordinary.
          </p>
        </div>

        <div className="hero-aside self-start max-lg:[@media(max-height:44rem)]:hidden lg:self-auto">
          <Magnetic>
            <a
              href="#performance"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget("#performance");
              }}
              className="type-label group flex min-h-11 items-center gap-3 text-paper"
            >
              Scroll
              <span className="relative block h-11 w-6 overflow-hidden" aria-hidden>
                <ArrowDown
                  size={24}
                  strokeWidth={1.5}
                  className="hero-cue absolute top-2.5 left-0 text-giallo"
                />
              </span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
