import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { sections } from "../data/carData";
import {
  gsap,
  pauseScroll,
  resumeScroll,
  ScrollTrigger,
  scrollToTarget,
  useGSAP,
} from "../lib/motion";
import { cn } from "../utils/cn";

export function Navbar() {
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useGSAP(() => {
    const setProgress = gsap.quickSetter(progress.current, "scaleX");

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setProgress(self.progress);
        setSolid(y > window.innerHeight * 0.6);
        setHidden(self.direction === 1 && y > window.innerHeight * 0.6);
      },
    });

    sections.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 50%",
        end: "bottom 50%",
        // Pinned content above changes these positions, so measure last
        refreshPriority: -10,
        onToggle: ({ isActive }) =>
          setActive((current) => (isActive ? id : current === id ? null : current)),
      });
    });
  });

  useEffect(() => {
    if (!open) return;
    pauseScroll();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      resumeScroll();
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const go = (event: MouseEvent, target: string) => {
    event.preventDefault();
    if (open) {
      setOpen(false);
      resumeScroll();
    }
    window.history.replaceState(null, "", target === "#top" ? window.location.pathname : target);
    scrollToTarget(target === "#top" ? 0 : target);
  };

  return (
    <>
      <header
        ref={header}
        onFocus={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-(--z-menu) transition-[transform,background-color] duration-500 ease-(--ease-out-expo)",
          solid && !open ? "bg-ink" : "bg-transparent",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="gutter flex h-18 items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(event) => go(event, "#top")}
            className="flex min-h-11 items-center gap-3"
            aria-label="Revuelto, back to the top"
          >
            <span aria-hidden className="h-4 w-3 -skew-x-[20deg] bg-giallo" />
            <span className="type-wide text-base font-semibold uppercase">Revuelto</span>
          </a>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(event) => go(event, `#${id}`)}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "type-label group relative flex min-h-11 items-center transition-colors duration-300",
                      active === id ? "text-paper" : "text-silver hover:text-paper",
                    )}
                  >
                    {label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-2 h-0.5 origin-left -skew-x-[45deg] bg-giallo transition-transform duration-500 ease-(--ease-out-expo)",
                        active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="type-label hidden text-silver lg:block">Unofficial fan concept</p>

          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            {open ? <X size={26} strokeWidth={1.75} /> : <Menu size={26} strokeWidth={1.75} />}
          </button>
        </div>

        <span
          ref={progress}
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-giallo transition-opacity duration-300",
            solid && !open ? "opacity-100" : "opacity-0",
          )}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="fixed inset-0 z-(--z-nav) flex flex-col justify-between overflow-y-auto bg-coal pt-24 pb-10 lg:hidden"
            initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
            animate={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 130%)" }}
            exit={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.18, 1] }}
          >
            <nav aria-label="Sections" className="gutter">
              <ul>
                {sections.map(({ id, label }, index) => (
                  <li key={id} className="overflow-hidden">
                    <motion.a
                      href={`#${id}`}
                      onClick={(event) => go(event, `#${id}`)}
                      className="type-mass block py-2 text-[clamp(3.5rem,19vw,7rem)]"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.22 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="gutter mt-10 text-silver">
              Unofficial fan concept. Not affiliated with Automobili Lamborghini.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
