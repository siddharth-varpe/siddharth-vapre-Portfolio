"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useSafeReducedMotion } from "./motion-wrapper";

/**
 * Technical Editorial Reading Scroll Progress Bar.
 * Fixed at the very top edge of the viewport (z-[60]).
 * Uses GPU transform `scaleX` for 60fps performance without triggering browser reflow.
 */
export function ScrollProgressBar() {
  const shouldReduceMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-zinc-900 dark:bg-white origin-left z-[60] pointer-events-none opacity-85"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
