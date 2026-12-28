import { RotateCcw } from "lucide-react";
import { useRef } from "react";
import { pace, power, powertrain } from "../data/carData";
import {
  DESKTOP,
  gsap,
  MOTION_OK,
  ScrollTrigger,
  SplitText,
  useGSAP,
  useSectionMotion,
} from "../lib/motion";
import { cn } from "../utils/cn";
import { Magnetic, solidButton } from "./ui/Magnetic";
import { RevealPhoto } from "./ui/Photo";

const whole = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const v12Share = (power.v12 / power.combined) * 100;

export function Performance() {
  const root = useRef<HTMLElement>(null);
  const run = useRef<gsap.core.Timeline | null>(null);

  useSectionMotion(root);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const $ = <T extends HTMLElement>(selector: string) => section.querySelector<T>(selector)!;

      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, desktop: DESKTOP }, (context) => {
        const { ok, desktop } = context.conditions as { ok: boolean; desktop: boolean };
        if (!ok) return;

        /* ---- Statement lights up word by word ---- */
        const words = SplitText.create(".perf-statement", { type: "words" }).words;
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".perf-statement",
              start: "top 82%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );

        /* ---- Power: 825 from the V12, then 190 more from the motors ---- */
        const output = $(".power-value");
        const count = { value: 0 };
        const showPower = () => {
          output.textContent = whole.format(Math.round(count.value));
        };
        const build = gsap
          .timeline({ defaults: { ease: "none" } })
          .to(count, { value: power.v12, duration: 5, onUpdate: showPower })
          .from(".power-v12", { scaleX: 0, duration: 5 }, 0)
          .from(".power-v12-label", { opacity: 0, duration: 0.8 }, 4.2)
          .to(count, { value: power.combined, duration: 2.2, onUpdate: showPower }, 5.8)
          .from(".power-electric", { scaleX: 0, duration: 2.2 }, 5.8)
          .from(".power-electric-label", { opacity: 0, duration: 0.8 }, 7.2)
          .to({}, { duration: 1.4 });
        output.textContent = "0";

        if (desktop) {
          ScrollTrigger.create({
            animation: build,
            trigger: ".power-stage",
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          });
        } else {
          build.timeScale(3.4);
          ScrollTrigger.create({
            animation: build,
            trigger: ".power-stage",
            start: "top 62%",
            once: true,
          });
        }

        /* ---- Pace: the needle covers 0 to 100 in exactly 2.5 seconds ---- */
        const seconds = $(".pace-seconds");
        const top = $(".pace-top");
        const readout = $(".pace-readout");
        const needle = $(".pace-needle");
        const trail = $(".pace-trail");
        const clock = { t: 0 };
        const speed = { v: 0 };

        const draw = () => {
          const share = speed.v / pace.topSpeed;
          needle.style.left = `${share * 100}%`;
          trail.style.transform = `scaleX(${share})`;
          readout.textContent = `${Math.round(speed.v)} km/h`;
          readout.style.transform = `translateX(${-share * 100}%)`;
        };

        const timeline = gsap
          .timeline({ paused: true })
          .set(readout, { opacity: 1 })
          .fromTo(
            clock,
            { t: 0 },
            {
              t: pace.zeroToHundred,
              duration: pace.zeroToHundred,
              ease: "none",
              onUpdate: () => {
                seconds.textContent = clock.t.toFixed(1);
              },
            },
            0,
          )
          .fromTo(
            speed,
            { v: 0 },
            { v: 100, duration: pace.zeroToHundred, ease: "sine.out", onUpdate: draw },
            0,
          )
          .fromTo(".pace-seconds-block", { opacity: 0.5 }, { opacity: 1, duration: 0.2 }, pace.zeroToHundred)
          .fromTo(".pace-top-block", { opacity: 0.35 }, { opacity: 1, duration: 0.5 }, ">0.35")
          .to(speed, { v: pace.topSpeed, duration: 2.6, ease: "power2.inOut", onUpdate: draw }, "<")
          .fromTo(
            top,
            { textContent: 0 },
            { textContent: pace.topSpeed, duration: 2.6, ease: "power2.inOut", snap: { textContent: 1 } },
            "<",
          );
        seconds.textContent = "0.0";
        top.textContent = "0";
        draw();
        run.current = timeline;

        ScrollTrigger.create({
          trigger: ".pace-stage",
          start: "top 58%",
          once: true,
          onEnter: () => timeline.play(0),
        });

        /* ---- Specification rows ---- */
        gsap.from(".spec-rule", {
          scaleX: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ".spec-list", start: "top 82%", once: true },
        });

        return () => {
          run.current = null;
          output.textContent = whole.format(power.combined);
          seconds.textContent = pace.zeroToHundred.toFixed(1);
          top.textContent = String(pace.topSpeed);
          readout.removeAttribute("style");
          needle.removeAttribute("style");
          trail.removeAttribute("style");
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="performance" aria-labelledby="performance-title" className="bg-ink">
      <div className="gutter pt-28 pb-16 lg:pt-44 lg:pb-10">
        <h2 id="performance-title" data-title className="type-mass section-title -ml-[0.03em]">
          Performance
        </h2>
        <p className="perf-statement type-wide mt-12 max-w-[21ch] text-[clamp(1.75rem,4vw,4rem)] lg:mt-20 lg:ml-auto">
          The V12 stayed. Three electric motors joined it.
        </p>
      </div>

      {/* Power */}
      <div className="power-stage gutter flex flex-col justify-center py-20 lg:h-[100svh] lg:min-h-[36rem] lg:py-0">
        <p className="flex items-start gap-[0.03em] text-[51vw] lg:text-[min(47vw,74svh)]">
          <span className="sr-only">1,015 CV combined maximum power</span>
          <span
            aria-hidden
            className="power-value type-mass -ml-[0.03em] leading-[0.76] tabular-nums"
          >
            1,015
          </span>
          <span aria-hidden className="type-wide mt-[0.02em] text-[0.11em] leading-none text-giallo">
            CV
          </span>
        </p>

        <div className="mt-[11vw] lg:mt-[min(8.6vw,13.5svh)]">
          <div aria-hidden className="flex h-3 gap-1">
            <div
              className="power-v12 origin-left bg-giallo"
              style={{ width: `${v12Share}%` }}
            />
            <div className="power-electric flex-1 origin-left bg-silver" />
          </div>
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:justify-between lg:gap-8">
            <p className="power-v12-label type-label text-paper">
              <span className="text-giallo">825 CV</span> from the V12 alone, at 9,250 rpm
            </p>
            <p className="power-electric-label type-label text-paper lg:text-right">
              <span className="text-silver">190 CV more</span> with the electric motors. 1,001 hp in
              all.
            </p>
          </div>
        </div>
      </div>

      {/* Acceleration and top speed on one scale */}
      <div className="pace-stage gutter py-24 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="pace-seconds-block">
            <h3 className="type-wide text-xl lg:text-2xl">0 to 100 km/h</h3>
            <p className="type-mass mt-5 flex items-end gap-[0.1em] text-[clamp(8.5rem,24vw,25rem)] leading-[0.76] tabular-nums">
              <span className="sr-only">2.5 seconds</span>
              <span aria-hidden className="pace-seconds">
                2.5
              </span>
              <span aria-hidden className="type-wide text-[0.13em] leading-none normal-case">
                s
              </span>
            </p>
          </div>
          <div className="pace-top-block lg:text-right">
            <h3 className="type-wide text-xl lg:text-2xl">Maximum speed, over</h3>
            <p className="type-mass mt-5 flex items-end gap-[0.1em] text-[clamp(8.5rem,24vw,25rem)] leading-[0.76] tabular-nums lg:justify-end">
              <span className="sr-only">350 kilometres per hour</span>
              <span aria-hidden className="pace-top">
                350
              </span>
              <span aria-hidden className="type-wide text-[0.13em] leading-none normal-case">
                km/h
              </span>
            </p>
          </div>
        </div>

        <div aria-hidden className="mt-20 lg:mt-24">
          <div className="relative h-px bg-silver/35">
            <span className="pace-trail absolute -top-px left-0 h-[3px] w-full origin-left bg-giallo" />
            <span className="pace-needle absolute left-full">
              <span className="absolute -top-4 -left-0.5 h-8 w-1 -skew-x-[20deg] bg-giallo" />
              <span className="pace-readout type-label absolute -top-12 -translate-x-full whitespace-nowrap tabular-nums text-giallo">
                350 km/h
              </span>
            </span>
          </div>
          <ol className="type-label relative mt-7 h-12 text-silver">
            {pace.marks.map(({ at, note }) => (
              <li
                key={at}
                className={cn(
                  "absolute top-0",
                  at === pace.topSpeed ? "right-0 text-right" : at > 0 && "-translate-x-1/2 text-center",
                )}
                style={at === pace.topSpeed ? undefined : { left: `${(at / pace.topSpeed) * 100}%` }}
              >
                <span className="block text-paper">{at}</span>
                <span className="block whitespace-nowrap">{note}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col items-start gap-6 lg:mt-12 lg:flex-row lg:items-center lg:gap-10">
          <Magnetic className="motion-reduce:hidden">
            <button type="button" onClick={() => run.current?.restart()} className={solidButton}>
              Run it again
              <RotateCcw
                size={18}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-700 ease-(--ease-out-expo) group-hover:-rotate-180"
              />
            </button>
          </Magnetic>
          <p className="max-w-[44ch] text-silver motion-reduce:hidden">
            The needle reaches 100 in real time. What you just watched is how long the car takes.
          </p>
        </div>
      </div>

      {/* Powertrain */}
      <div className="grid items-start gap-12 pb-28 lg:grid-cols-12 lg:gap-0 lg:pb-44">
        <div className="lg:col-span-6">
          <RevealPhoto
            name="engine"
            alt="Black and white view down into the engine bay, with the V12 between two carbon buttresses and the twin exhausts below"
            sizes="(min-width: 1024px) 50vw, 100vw"
            frame="aspect-[4/5]"
          />
        </div>
        <div className="gutter lg:sticky lg:top-24 lg:col-span-6 lg:pl-[7vw]">
          <h3 data-lines className="type-wide max-w-[17ch] text-[clamp(1.75rem,3vw,3rem)]">
            Lamborghini’s first plug-in hybrid V12
          </h3>
          <dl className="spec-list mt-10 lg:mt-14">
            {powertrain.map(({ term, detail }) => (
              <div key={term} className="relative py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
                <span
                  aria-hidden
                  className="spec-rule absolute inset-x-0 top-0 h-px origin-left bg-silver/25"
                />
                <dt className="type-label text-silver">{term}</dt>
                <dd className="mt-1 text-paper sm:mt-0">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
