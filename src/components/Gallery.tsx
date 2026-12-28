import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "../data/carData";
import { pauseScroll, resumeScroll, useSectionMotion } from "../lib/motion";
import { cn } from "../utils/cn";
import { Photo } from "./ui/Photo";

export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  useSectionMotion(root);

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="bg-ink">
      <div className="gutter grid gap-10 pt-28 pb-16 lg:grid-cols-12 lg:items-end lg:pt-44 lg:pb-24">
        <h2
          id="gallery-title"
          data-title
          className="type-mass section-title -ml-[0.03em] lg:col-span-8"
        >
          Gallery
        </h2>
        <p data-lines className="type-wide max-w-[20ch] text-[clamp(1.375rem,2.1vw,2.125rem)] lg:col-span-4">
          The same car, in every colour except yellow.
        </p>
      </div>

      <div className="gallery-grid grid gap-x-2 gap-y-12 lg:grid-cols-12 lg:gap-y-2">
        {gallery.map((item, index) => (
          <button
            key={item.image}
            type="button"
            aria-label={`Open photo: ${item.title}. ${item.caption}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setOpen(index);
            }}
            className={cn(
              "gallery-item group relative block text-left transition-opacity duration-700 ease-(--ease-out-expo) focus-visible:outline-offset-[-4px]",
              item.cell,
            )}
          >
            <span
              data-slash
              className={cn("relative block overflow-hidden bg-coal", item.frame)}
            >
              <span data-settle className="block h-full w-full">
                <Photo
                  name={item.image}
                  alt={item.alt}
                  sizes={item.sizes}
                  className={cn(
                    "transition-transform duration-[1.6s] ease-(--ease-out-expo)",
                    item.position,
                  )}
                />
              </span>
              <span aria-hidden className="sheen pointer-events-none absolute inset-0" />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-ink/85 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
              />
            </span>

            <span className="mt-4 flex items-start justify-between gap-6 px-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:items-end lg:overflow-hidden lg:p-8">
              <span className="block transition-[translate,opacity] duration-700 ease-(--ease-out-expo) lg:translate-y-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                <span className="type-wide block text-xl text-paper lg:text-2xl">{item.title}</span>
                <span className="mt-1 block max-w-[44ch] text-silver">{item.caption}</span>
              </span>
              <span
                aria-hidden
                className="cut grid size-11 shrink-0 place-items-center bg-giallo text-ink transition-[scale,opacity] duration-500 ease-(--ease-out-expo) lg:scale-50 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-visible:scale-100 lg:group-focus-visible:opacity-100"
              >
                <Plus size={20} strokeWidth={2} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox index={open} onChange={setOpen} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}

type LightboxProps = {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

function Lightbox({ index, onChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [direction, setDirection] = useState(1);
  const item = gallery[index];

  const step = useCallback(
    (delta: number) => {
      setDirection(delta);
      onChange((index + delta + gallery.length) % gallery.length);
    },
    [index, onChange],
  );

  useEffect(() => {
    pauseScroll();
    closeButton.current?.focus({ preventScroll: true });
    return resumeScroll;
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "Tab") {
        // Keep focus inside the dialog
        const controls = dialog.current?.querySelectorAll<HTMLElement>("button");
        if (!controls?.length) return;
        const first = controls[0];
        const end = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          end.focus();
        } else if (!event.shiftKey && document.activeElement === end) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, step]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) {
      step(info.offset.x < 0 ? 1 : -1);
    }
  };

  const shift = reduced ? 0 : 90;
  const control =
    "grid size-12 place-items-center text-paper transition-colors duration-300 hover:bg-giallo hover:text-ink";

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${gallery.length}: ${item.title}`}
      className="fixed inset-0 z-(--z-dialog) flex flex-col bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex justify-end p-3 lg:p-5">
        <button ref={closeButton} type="button" onClick={onClose} aria-label="Close photo" className={control}>
          <X size={26} strokeWidth={1.75} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={item.image}
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * shift }),
              rest: { opacity: 1, x: 0 },
              leave: (d: number) => ({ opacity: 0, x: d * -shift }),
            }}
            initial="enter"
            animate="rest"
            exit="leave"
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
          >
            <Photo name={item.image} alt={item.alt} className="object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="gutter flex items-end justify-between gap-6 py-6 lg:py-8">
        <div aria-live="polite">
          <p className="type-wide text-xl lg:text-2xl">{item.title}</p>
          <p className="mt-1 max-w-[44ch] text-silver">{item.caption}</p>
        </div>
        <div className="flex shrink-0">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
            <ArrowLeft size={24} strokeWidth={1.75} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
            <ArrowRight size={24} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
