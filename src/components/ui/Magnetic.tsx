import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "../../utils/cn";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the control follows the pointer, as a share of the offset */
  strength?: number;
};

const spring = { stiffness: 220, damping: 18, mass: 0.6 };

/** Pulls its child gently towards a mouse pointer. Ignores touch input. */
export function Magnetic({ children, className, strength = 0.32 }: MagneticProps) {
  const reduced = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span
      className={cn("inline-block", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.span className="inline-block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Shared look for solid buttons and links */
export const solidButton =
  "cut group inline-flex min-h-12 items-center gap-3 bg-giallo px-6 py-3 text-ink type-label font-semibold transition-colors duration-300 hover:bg-paper";
