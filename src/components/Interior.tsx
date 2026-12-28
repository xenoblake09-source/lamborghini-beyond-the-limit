import { useRef } from "react";
import { displays } from "../data/carData";
import { useSectionMotion } from "../lib/motion";
import { RevealPhoto } from "./ui/Photo";

export function Interior() {
  const root = useRef<HTMLElement>(null);
  useSectionMotion(root);

  return (
    <section
      ref={root}
      id="interior"
      aria-labelledby="interior-title"
      className="mt-24 overflow-x-clip bg-coal lg:mt-0"
    >
      {/* Cockpit */}
      <div className="relative">
        <RevealPhoto
          name="cockpit"
          alt="The cockpit seen through the open passenger door, trimmed in black and tan leather"
          frame="aspect-[4/5] sm:aspect-[3/2] lg:aspect-auto lg:h-[112svh] lg:min-h-[42rem]"
          className="object-[52%_50%] lg:object-[50%_60%]"
          parallax={8}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-coal to-transparent to-45%"
        />
        <h2
          id="interior-title"
          data-title
          className="type-mass section-title gutter absolute inset-x-0 bottom-0 z-(--z-raised) -mb-[0.32em] lg:text-right"
        >
          Interior
        </h2>
      </div>

      <div className="gutter grid gap-6 pt-[clamp(4.5rem,10vw,10rem)] pb-24 lg:grid-cols-12 lg:pb-36">
        <h3 className="type-wide text-2xl lg:col-span-3">Cockpit</h3>
        <p className="max-w-[42ch] text-lg text-silver lg:col-span-5">
          You sit low, with a tall central tunnel at your elbow. The hybrid battery lives inside it.
        </p>
      </div>

      {/* Dashboard, with the central display layered over it */}
      <div className="relative lg:pb-28">
        <figure className="lg:w-[66vw]">
          <RevealPhoto
            name="dashboard"
            alt="Black and white view across the dashboard, with stitched leather around the passenger air vent"
            sizes="(min-width: 1024px) 66vw, 100vw"
            frame="aspect-[4/3]"
          />
          <figcaption className="gutter mt-6 max-w-[40rem] lg:pr-0">
            <h3 className="type-wide text-2xl">Dashboard</h3>
            <p className="mt-3 max-w-[40ch] text-lg text-silver">
              The dash is a thin wing that floats clear of the doors, with the vents cut into its
              ends.
            </p>
          </figcaption>
        </figure>

        <figure className="relative z-(--z-raised) mt-16 ml-auto w-[86vw] sm:w-[62vw] lg:absolute lg:top-[16vw] lg:right-0 lg:mt-0 lg:w-[42vw]">
          <RevealPhoto
            name="display"
            alt="The portrait central display, framed in carbon fibre above the centre console"
            sizes="(min-width: 1024px) 42vw, 86vw"
            frame="aspect-square"
            className="object-[42%_30%]"
            parallax={10}
          />
        </figure>
      </div>

      {/* Digital displays */}
      <div className="gutter grid gap-10 pt-20 pb-24 lg:grid-cols-12 lg:pt-32 lg:pb-40">
        <div className="lg:col-span-4">
          <h3 className="type-wide text-2xl">Digital displays</h3>
          <p className="mt-4 max-w-[36ch] text-lg text-silver">
            Three screens share one set of information. Swipe on the centre display to send it to the
            driver or the passenger.
          </p>
        </div>
        <dl className="flex flex-wrap items-end gap-x-[5vw] gap-y-10 lg:gap-x-[6vw] lg:col-span-8 lg:justify-end">
          {displays.map(({ size, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="type-label mt-4 text-silver">{label}</dt>
              {/* Each figure is set in proportion to its screen */}
              <dd
                data-title
                className="type-mass tabular-nums"
                style={{ fontSize: `clamp(${size * 0.43}rem, ${size * 1.16}vw, ${size * 1.35}rem)` }}
              >
                {size.toFixed(1)}″
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Steering wheel, with the materials layered beneath it */}
      <div className="relative pb-28 lg:pb-44">
        <figure className="relative z-(--z-raised) lg:ml-[9vw] lg:grid lg:w-[78vw] lg:grid-cols-[1fr_22rem] lg:gap-12">
          <RevealPhoto
            name="wheel-driver"
            alt="Black and white driver's view of the flat-bottomed steering wheel and its rotary dials"
            sizes="(min-width: 1024px) 52vw, 100vw"
            frame="aspect-[4/3]"
          />
          <figcaption className="gutter mt-6 lg:mt-[7vw] lg:px-0">
            <h3 className="type-wide text-2xl">Steering wheel</h3>
            <p className="mt-3 max-w-[38ch] text-lg text-silver">
              Four dials sit under your thumbs. They choose the driving mode and the electric mode,
              lift the nose, and set the rear wing.
            </p>
          </figcaption>
        </figure>

        <figure className="mt-20 lg:-mt-[9vw] lg:ml-auto lg:w-[72vw]">
          <RevealPhoto
            name="materials"
            alt="Tan leather centre console with contrast stitching, carbon fibre and the red start button cover"
            sizes="(min-width: 1024px) 72vw, 100vw"
            frame="aspect-[4/3] sm:aspect-[21/9]"
            className="object-[34%_50%]"
            parallax={9}
          />
          <figcaption className="gutter mt-6 lg:grid lg:grid-cols-[auto_1fr] lg:gap-x-[4vw] lg:pl-[12vw]">
            <h3 className="type-wide text-2xl">Premium materials</h3>
            <p className="mt-3 max-w-[42ch] text-lg text-silver lg:mt-0">
              Leather over the parts you lean on, carbon fibre around the parts you look at, and one
              red cover over the start button.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
