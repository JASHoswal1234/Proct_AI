"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainerVariants, fadeUpVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

// ─── ScrollReveal ─────────────────────────────────────────────────────────────
// Wraps children in a scroll-triggered Framer Motion container.
// Children with variants will stagger in on scroll.

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  stagger?: boolean;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  once = true,
  stagger = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={stagger ? staggerContainerVariants : undefined}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── RevealItem ───────────────────────────────────────────────────────────────
// Use inside a ScrollReveal to animate individual items

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealItem({ children, className }: RevealItemProps) {
  return (
    <motion.div className={cn(className)} variants={fadeUpVariants}>
      {children}
    </motion.div>
  );
}
