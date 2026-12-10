"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------------- */
/* 0. HYDRATION-SAFE REDUCED MOTION HOOK                                     */
/* Returns `false` during SSR & initial hydration pass so server HTML and    */
/* client DOM match identically, then syncs OS prefers-reduced-motion.       */
/* ------------------------------------------------------------------------- */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? Boolean(prefersReduced) : false;
}

/* ------------------------------------------------------------------------- */
/* 1. REVEAL PRIMITIVE                                                       */
/* ------------------------------------------------------------------------- */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.42,
  yOffset = 14,
  className = "",
}: RevealProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------------- */
/* 1B. SCROLL FLOAT (SUBTLE CONTINUOUS PARALLAX DRIFT ON SCROLL)             */
/* ------------------------------------------------------------------------- */
interface ScrollFloatProps {
  children: React.ReactNode;
  yRange?: [number, number];
  className?: string;
}

/**
 * Lightweight GPU-accelerated vertical scroll drift for decorative accents.
 * Preserves outer positioning via `className` and respects reduced-motion preferences.
 */
export function ScrollFloat({
  children,
  yRange = [-18, 18],
  className = "",
}: ScrollFloatProps) {
  const shouldReduceMotion = useSafeReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* 2. STAGGER GROUP & ITEM                                                   */
/* ------------------------------------------------------------------------- */
interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.06,
}: StaggerGroupProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.38,
            ease: [0.21, 0.47, 0.32, 0.98],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------------- */
/* 3. HOVER CARD (SUBTLE 2D ELEVATION)                                       */
/* ------------------------------------------------------------------------- */
interface HoverCardProps {
  children: React.ReactNode;
  className?: string;
}

export function HoverCard({ children, className = "" }: HoverCardProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -2, transition: { duration: 0.18, ease: "easeOut" } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------------- */
/* 4. SPOTLIGHT CARD (INTERACTIVE 2D MOUSE ILLUMINATION)                      */
/* Uses zero-re-render CSS variables for 60fps GPU-accelerated glow          */
/* ------------------------------------------------------------------------- */
interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  ...props
}: SpotlightCardProps) {
  const divProps = { ...props };
  delete divProps.spotlightColor;
  return (
    <div className={cn("relative overflow-hidden", className)} {...divProps}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* 5. ANIMATED DIVIDER (TECHNICAL EDITORIAL HAIRLINE SEPARATOR)               */
/* ------------------------------------------------------------------------- */
interface AnimatedDividerProps {
  className?: string;
}

export function AnimatedDivider({ className = "" }: AnimatedDividerProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={cn("h-px w-full bg-border", className)} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "h-px w-full origin-left bg-border",
        className
      )}
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------------- */
/* 6. STATUS BEACON (PULSING LIVE INDICATOR)                                  */
/* ------------------------------------------------------------------------- */
interface StatusBeaconProps {
  status?: "live" | "busy" | "idle";
  className?: string;
}

export function StatusBeacon({
  status = "live",
  className = "",
}: StatusBeaconProps) {
  const shouldReduceMotion = useSafeReducedMotion();

  const colorMap = {
    live: "bg-blue-500 text-blue-500",
    busy: "bg-amber-400 text-amber-400",
    idle: "bg-blue-400 text-blue-400",
  };

  const pingColorMap = {
    live: "bg-blue-500/70",
    busy: "bg-amber-400/70",
    idle: "bg-blue-400/70",
  };

  return (
    <span
      className={cn("relative inline-flex h-2 w-2 items-center justify-center", className)}
      aria-hidden="true"
    >
      {!shouldReduceMotion && (
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full animate-ping opacity-75",
            pingColorMap[status]
          )}
        />
      )}
      <span
        className={cn(
          "relative inline-flex h-1.5 w-1.5 rounded-full",
          colorMap[status]
        )}
      />
    </span>
  );
}
