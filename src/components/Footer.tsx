import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { credits, sections } from "../data/carData";
import { ScrollTrigger, scrollToTarget } from "../lib/motion";
import { cn } from "../utils/cn";

const link =
  "underline decoration-silver/40 underline-offset-4 transition-colors duration-300 hover:text-paper hover:decoration-giallo";

export function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="bg-ink pt-20 pb-10 lg:pt-28">
      <div className="gutter grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="type-wide max-w-[26ch] text-[clamp(1.375rem,2.4vw,2.25rem)]">
            An unofficial concept, made by a fan.
          </p>
          <p className="mt-6 max-w-[58ch] text-silver">
            This site is not affiliated with, endorsed by or connected to Automobili Lamborghini
            S.p.A. or the Volkswagen Group. Lamborghini, Revuelto and Aventador are trademarks of
            their owner, used here only to identify the car. Nothing here is for sale.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-10">
          <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(`#${id}`);
                  }}
                  className="type-label inline-flex min-h-11 items-center text-silver transition-colors duration-300 hover:text-giallo"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="gutter mt-16">
        <div className="border-t border-silver/25">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="photo-credits"
            className="type-label flex min-h-16 w-full items-center justify-between gap-6 text-left"
          >
            Photo credits and licences
            <Plus
              size={22}
              strokeWidth={1.75}
              aria-hidden
              className={cn(
                "shrink-0 text-giallo transition-transform duration-500 ease-(--ease-out-expo)",
                open && "rotate-45",
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="photo-credits"
                className="overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onAnimationComplete={() => ScrollTrigger.refresh()}
              >
                <p className="max-w-[66ch] text-silver">
                  Every photograph shows a real Revuelto. The images have been cropped and graded,
                  and some backgrounds have been darkened or removed. Edited versions of CC BY-SA
                  photographs are shared under the same licence.
                </p>
                <ul className="grid gap-x-10 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
                  {credits.map(({ author, licence, licenceUrl, works }) => (
                    <li key={author} className="text-[0.9375rem] leading-relaxed text-silver">
                      <p className="text-paper">{author}</p>
                      <p>
                        {works.map(({ label, url }, index) => (
                          <span key={url}>
                            {index > 0 && ", "}
                            <a href={url} target="_blank" rel="noreferrer" className={link}>
                              {label}
                            </a>
                          </span>
                        ))}
                      </p>
                      <p>
                        <a href={licenceUrl} target="_blank" rel="license noreferrer" className={link}>
                          {licence}
                        </a>
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="border-t border-silver/25 pt-6 text-[0.9375rem] text-silver">
          Specifications follow Lamborghini’s published figures for the Revuelto coupé and can vary by
          market.
        </p>
      </div>
    </footer>
  );
}
