import type { Variants } from "framer-motion";

export const EASE_CINEMA = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_CINEMA },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_CINEMA },
  },
};

/* Card flips up from a 3D-tilted position — use inside a perspective container */
export const enter3d: Variants = {
  hidden: { opacity: 0, y: 56, rotateX: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_CINEMA },
  },
};

/* Swings in from the left with a 3D yaw — for timeline items */
export const enterSwing: Variants = {
  hidden: { opacity: 0, x: -48, rotateY: 14 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: { duration: 0.7, ease: EASE_CINEMA },
  },
};

/* Per-letter 3D flip for hero headline */
export const letterFlip: Variants = {
  hidden: { opacity: 0, rotateX: 95, y: 24 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { type: "spring", damping: 16, stiffness: 180 },
  },
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};

export const viewportOnce = { once: true, margin: "-80px" } as const;
