import { useRef } from "react";
import { dimensions } from "../data/carData";
import { DESKTOP, gsap, MOTION_OK, useGSAP, useSectionMotion } from "../lib/motion";
import { Photo, RevealPhoto } from "./ui/Photo";

export function Exterior() {
  const root = useRef<HTMLElement>(null);
  useSectionMotion(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, desktop: DESKTOP }, (context) => {
        const { ok, desktop } = context.conditions as { ok: boolean; desktop: boolean };
        if (!ok) return;

        if (desktop) {
          // The car rolls into place, then the measurements are drawn
          gsap
            .timeline({
              scrollTrigger: {
                trigger: ".profile-stage",
                start: "top 85%",
                end: "center 48%",
                scrub: 0.5,
              },
            })
            .from(".profile-car", { xPercent: -46, ease: "power2.out", duration: 3 })
            .from(".dim-line", { scaleX: 0, ease: "power2.inOut", duration: 1.2, stagger: 0.25 }, 2.2)
            .from(".dim-line-y", { scaleY: 0, ease: "power2.inOut", duration: 1.2 }, 2.6)
            .from(".dim-label", { opacity: 0, duration: 0.5, stagger: 0.2 }, 3);
        } else {
          // On small screens the car is wider than the display, so pan along it
          gsap.fromTo(
            ".profile-track",
            { x: 0 },
            {
              x: () => {
                const track = root.current!.querySelector<HTMLElement>(".profile-track")!;
                return -(track.offsetWidth - window.innerWidth);
              },
              ease: "none",
              scrollTrigger: {
                trigger: ".profile-stage",
                start: "top 65%",
                end: "bottom 35%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="exterior"
      aria-labelledby="exterior-title"
      className="overflow-x-clip bg-ink"
    >
      {/* Front */}
      <div className="relative">
        <RevealPhoto
          name="front"
          alt="Yellow Revuelto photographed from above its front corner in a dark room"
          frame="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[118svh] lg:min-h-[44rem]"
          className="object-[46%_50%] lg:object-[50%_40%]"
          parallax={8}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/10 via-45% to-ink/70"
        />
        <h2
          id="exterior-title"
          data-title
          className="type-mass section-title gutter absolute inset-x-0 bottom-0 z-(--z-raised) -mb-[0.32em]"
        >
          Exterior
        </h2>
      </div>

      <div className="gutter grid gap-6 pt-[clamp(4.5rem,10vw,10rem)] pb-24 lg:grid-cols-12 lg:pb-32">
        <h3 className="type-wide text-2xl lg:col-span-3 lg:col-start-7">Front</h3>
        <p className="max-w-[38ch] text-lg text-silver lg:col-span-3">
          The bonnet falls low between two open corners. Most of what looks like bodywork here is
          really an air intake.
        </p>
      </div>

      {/* Side */}
      <div className="profile-stage py-16 lg:py-24">
        <div className="profile-track w-[215vw] px-5 lg:w-auto lg:px-[clamp(5.5rem,8vw,9rem)]">
          <div className="relative">
            <div className="relative">
              <div className="profile-car">
                <Photo
                  name="side-profile"
                  alt="Yellow Revuelto in side profile, facing right"
                  sizes="(min-width: 1024px) 90vw, 215vw"
                  className="h-auto object-contain"
                />
              </div>

              {/* Height, from the tyres to the roof */}
              <div aria-hidden className="absolute inset-y-0 -right-9 hidden w-5 lg:block">
                <span className="dim-line-y absolute inset-y-0 left-0 w-px origin-bottom bg-silver/60" />
                <span className="absolute top-0 -left-1.5 h-px w-3 bg-silver/60" />
                <span className="absolute bottom-0 -left-1.5 h-px w-3 bg-silver/60" />
                <span className="dim-label type-label absolute top-1/2 left-5 -translate-y-1/2 whitespace-nowrap text-paper [writing-mode:vertical-rl]">
                  {dimensions.height}
                </span>
              </div>
            </div>

            {/* Wheelbase, measured between the wheel centres in the photograph */}
            <div className="relative mt-8 h-8 lg:mt-12" style={{ marginLeft: "22.93%", width: "57.84%" }}>
              <span aria-hidden className="dim-line absolute inset-x-0 top-0 h-px origin-left bg-giallo" />
              <span aria-hidden className="absolute -top-1.5 left-0 h-3 w-px bg-giallo" />
              <span aria-hidden className="absolute -top-1.5 right-0 h-3 w-px bg-giallo" />
              <p className="dim-label type-label absolute top-3 left-0 whitespace-nowrap text-paper">
                Wheelbase {dimensions.wheelbase}
              </p>
            </div>

            {/* Overall length */}
            <div className="relative mt-9 h-8">
              <span aria-hidden className="dim-line absolute inset-x-0 top-0 h-px origin-left bg-silver/60" />
              <span aria-hidden className="absolute -top-1.5 left-0 h-3 w-px bg-silver/60" />
              <span aria-hidden className="absolute -top-1.5 right-0 h-3 w-px bg-silver/60" />
              <p className="dim-label type-label absolute top-3 left-0 whitespace-nowrap text-paper">
                Length {dimensions.length}
              </p>
            </div>
          </div>
        </div>

        <div className="gutter mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12">
          <h3 className="type-wide text-2xl lg:col-span-3">Side profile</h3>
          <p className="max-w-[42ch] text-lg text-silver lg:col-span-5">
            One line runs from nose to tail with the cabin set into it. At its highest point the car
            stands {dimensions.height} off the ground.
          </p>
        </div>
      </div>

      {/* Rear */}
      <div className="relative py-20 lg:py-40">
        <div className="relative lg:ml-[16vw]">
          <RevealPhoto
            name="rear"
            alt="Yellow Revuelto from the rear corner, with hexagonal exhausts set high between the tail lamps"
            sizes="(min-width: 1024px) 84vw, 100vw"
            frame="aspect-[4/3] lg:aspect-[16/9]"
            className="object-[40%_50%]"
          />
          {/* Melt the photograph's floor and edge into the page */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px bg-[linear-gradient(to_top,var(--color-ink)_4%,transparent_42%),linear-gradient(to_right,var(--color-ink),transparent_9%),linear-gradient(to_bottom,var(--color-ink),transparent_16%)]"
          />
        </div>
        <div className="gutter relative z-(--z-raised) mt-8 lg:absolute lg:bottom-28 lg:left-0 lg:mt-0 lg:max-w-[33rem]">
          <h3 className="type-wide text-2xl">Rear design</h3>
          <p className="mt-4 max-w-[38ch] text-lg text-silver">
            Two hexagonal exhausts sit high in the tail, level with the lamps. Everything beneath
            them is given over to the diffuser.
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="grid gap-y-20 pt-8 pb-28 lg:grid-cols-12 lg:gap-y-0 lg:pb-44">
        <figure className="lg:col-span-7">
          <RevealPhoto
            name="headlight"
            alt="Close view of the headlight, set into a black surround beneath the bonnet edge"
            sizes="(min-width: 1024px) 58vw, 100vw"
            frame="aspect-[4/3]"
          />
          <figcaption className="gutter mt-6">
            <h3 className="type-wide text-2xl">Headlights</h3>
            <p className="mt-3 max-w-[42ch] text-lg text-silver">
              The lamp hides in the shadow of the bonnet. What you notice is the Y of the running
              light, wrapped around the intake.
            </p>
          </figcaption>
        </figure>

        <figure className="lg:col-span-4 lg:col-start-9 lg:mt-[22vw]">
          <RevealPhoto
            name="wheel"
            alt="Rear wheel with thin Y-shaped spokes over a carbon ceramic brake"
            sizes="(min-width: 1024px) 34vw, 100vw"
            frame="aspect-square lg:aspect-[4/5]"
            className="object-[46%_50%]"
          />
          <figcaption className="gutter mt-6 lg:pl-0">
            <h3 className="type-wide text-2xl">Wheels</h3>
            <p className="mt-3 max-w-[38ch] text-lg text-silver">
              20 inches at the front and 21 at the rear, or one size up as an option. Behind them are
              carbon ceramic discs, 410 mm across at the front with ten-piston calipers.
            </p>
          </figcaption>
        </figure>

        <figure className="grid gap-6 lg:col-span-12 lg:mt-36 lg:grid-cols-12 lg:items-end lg:gap-0">
          <figcaption className="gutter order-2 lg:order-1 lg:col-span-4 lg:pb-2">
            <h3 className="type-wide text-2xl">Aerodynamic details</h3>
            <p className="mt-3 max-w-[36ch] text-lg text-silver">
              The rear wing has three positions: closed, low drag and high downforce. It moves with
              the driving mode, or by a dial on the steering wheel.
            </p>
          </figcaption>
          <div className="order-1 lg:order-2 lg:col-span-8">
            <RevealPhoto
              name="aero"
              alt="Active rear wing raised above the rear haunch"
              sizes="(min-width: 1024px) 67vw, 100vw"
              frame="aspect-[3/2]"
              parallax={9}
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
