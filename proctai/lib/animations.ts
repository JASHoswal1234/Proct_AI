import { Variants } from "framer-motion";

// ─── Easing Curves ────────────────────────────────────────────────────────────

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;
export const EASE_OUT = [0, 0, 0.2, 1] as const;

// ─── Fade Up ──────────────────────────────────────────────────────────────────

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

// ─── Staggered Container ──────────────────────────────────────────────────────

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// ─── Word Tower (rises from below) ────────────────────────────────────────────

export const wordTowerVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.9,
      ease: EASE_OUT_EXPO,
    },
  }),
};

// ─── Scale Up ─────────────────────────────────────────────────────────────────

export const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

// ─── Slide In From Left ───────────────────────────────────────────────────────

export const slideInLeftVariants: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

// ─── Slide In From Right ──────────────────────────────────────────────────────

export const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

// ─── Pipeline Node ────────────────────────────────────────────────────────────

export const pipelineNodeVariants: Variants = {
  inactive: { opacity: 0.3, scale: 0.97 },
  active: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};
