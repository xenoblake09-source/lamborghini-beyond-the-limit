import { images, type ImageName } from "../../data/carData";
import { cn } from "../../utils/cn";

const base = `${import.meta.env.BASE_URL}images/`;

type PhotoProps = {
  name: ImageName;
  alt: string;
  sizes?: string;
  className?: string;
  /** Load straight away instead of lazily (first screen only) */
  priority?: boolean;
};

/** Responsive photograph: AVIF at three widths, with a WebP fallback. */
export function Photo({ name, alt, sizes = "100vw", className, priority = false }: PhotoProps) {
  const [width, height, full] = images[name];

  return (
    <picture className="contents">
      <source
        type="image/avif"
        srcSet={`${base}${name}-720.avif 720w, ${base}${name}-1280.avif 1280w, ${base}${name}-full.avif ${full}w`}
        sizes={sizes}
      />
      <img
        src={`${base}${name}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className={cn("h-full w-full object-cover", className)}
      />
    </picture>
  );
}

type FrameProps = PhotoProps & {
  /** Sizing for the frame, usually an aspect ratio */
  frame: string;
  /** Parallax travel in percent. The image is oversized to hide the drift. */
  parallax?: number;
};

/** A photograph that opens along the slanted cut, then drifts as you scroll. */
export function RevealPhoto({ frame, parallax = 6, ...photo }: FrameProps) {
  // Travel is relative to the oversized layer, so solve for an overscan that always covers it
  const overscan = parallax / (1 - parallax / 50) + 0.5;

  return (
    <div data-slash className={cn("relative overflow-hidden bg-coal", frame)}>
      <div
        data-parallax={parallax}
        className="absolute inset-x-0"
        style={{ top: `-${overscan}%`, bottom: `-${overscan}%` }}
      >
        <div data-settle className="h-full w-full">
          <Photo {...photo} />
        </div>
      </div>
    </div>
  );
}
