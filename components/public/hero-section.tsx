"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import {
  ArrowUpRight,
  Download,
  Mail,
  Code2,
  Layers,
  ShieldCheck,
  Cpu,
  Network,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollFloat, useSafeReducedMotion } from "@/components/motion";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/public/icons";
import type { HeroImageOverlay, MetricDocument, ProjectDocument } from "@/types/models";

interface HeroSectionProps {
  eyebrow?: string;
  subEyebrow?: string;
  name?: string;
  headline?: string;
  description?: string;
  availability?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  imageOverlay?: HeroImageOverlay;
  metrics?: MetricDocument[];
  projects?: ProjectDocument[];
}

const FOCUS_AREAS = [
  { label: "Full-Stack Development", icon: Code2 },
  { label: "Cybersecurity", icon: ShieldCheck },
  { label: "AI Integration", icon: Cpu },
  { label: "System Design", icon: Network },
] as const;

const PILLARS = [
  { label: "Build", icon: Code2 },
  { label: "Secure", icon: ShieldCheck },
  { label: "Scale", icon: Layers },
] as const;

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/siddharth-varpe",
    label: "LinkedIn Profile",
    external: true,
    icon: LinkedinIcon,
  },
  {
    href: "https://github.com/siddharth-varpe",
    label: "GitHub Profile",
    external: true,
    icon: GithubIcon,
  },
  {
    href: "mailto:siddharth.varpe0@gmail.com",
    label: "Send Email",
    external: false,
    icon: Mail,
  },
  {
    href: "https://instagram.com",
    label: "Instagram Profile",
    external: true,
    icon: InstagramIcon,
  },
] as const;

function HeroDotGrid({
  cols,
  rows,
  className,
}: {
  cols: number;
  rows: number;
  className?: string;
}) {
  return (
    <div
      className={cn("grid gap-2 pointer-events-none select-none", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <span
          key={i}
          className="h-1 w-1 rounded-full bg-zinc-900 dark:bg-zinc-300"
        />
      ))}
    </div>
  );
}

function HeroPortraitFrame({
  clipId,
  sizeClass,
  sizes,
}: {
  clipId: string;
  sizeClass: string;
  sizes: string;
}) {
  return (
    <div className={cn("relative mx-auto select-none pointer-events-none", sizeClass)}>
      {/* Top-right 5x4 dot grid */}
      <HeroDotGrid cols={5} rows={4} className="absolute right-[6%] top-[4%] z-0" />

      {/* Bottom-left 4x4 dot grid */}
      <HeroDotGrid cols={4} rows={4} className="absolute -left-[2%] bottom-[13%] z-0" />

      {/* Organic tilted grey backdrop + asymmetric S-curve wireframe + slanted parallelograms */}
      <svg
        viewBox="0 0 460 520"
        className="absolute inset-0 h-full w-full text-zinc-900 dark:text-zinc-200 pointer-events-none select-none z-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {/* Screen-left extends long & low with a smooth rounded elbow corner; bottom chest apex curves smoothly; screen-right sweeps diagonally upward */}
            <path d="M 0 0 L 1 0 L 1 0.66 L 0.88 0.67 C 0.75 0.78, 0.56 0.985, 0.43 0.985 C 0.30 0.985, 0.16 0.938, 0.085 0.916 C 0.032 0.900, 0.025 0.875, 0.026 0.825 L 0.026 0.78 L 0 0.78 Z" />
          </clipPath>
        </defs>

        {/* Soft tilted grey organic pill backdrop extending cleanly up-right */}
        <path
          d="M 88 310 C 66 264, 128 204, 212 152 C 292 102, 354 74, 386 112 C 416 148, 378 242, 308 308 C 238 374, 114 358, 88 310 Z"
          className="fill-zinc-200/85 dark:fill-zinc-800/75"
        />

        {/* Continuous thin wireframe contour: left edge sits inward so full left shoulder/arm protrudes cleanly, right edge hugs ~43deg diagonal cut */}
        <path
          d="M 94 146 C 98 62, 162 28, 234 48 C 298 66, 314 136, 352 196 C 390 256, 424 268, 404 310 C 378 362, 314 406, 266 456 C 228 496, 146 502, 102 464 C 76 442, 84 368, 88 272 C 90 218, 92 178, 94 146 Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        {/* Slanted black parallelogram accent - mid left straddling inward wireframe */}
        <polygon
          points="78,162 104,162 90,202 64,202"
          fill="currentColor"
        />

        {/* Slanted black parallelogram accent - lower right parallel to upward diagonal cut */}
        <polygon
          points="376,348 404,348 386,396 358,396"
          fill="currentColor"
        />
      </svg>

      {/* Portrait overlaid so left shoulder & arm protrude proudly outside contour while right side sweeps sharply upward & clipped */}
      <div
        className="absolute left-[2%] top-[5.5%] w-[91%] aspect-[626/663] z-10 pointer-events-none select-none"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <Image
          src="/images/siddharth-portrait-hero-v2.png"
          alt="Siddharth Varpe — Software Engineer"
          fill
          priority
          quality={95}
          sizes={sizes}
          className="object-contain object-bottom select-none"
        />
      </div>
    </div>
  );
}

export function HeroSection({
  eyebrow = "SOFTWARE ENGINEER",
  subEyebrow = "Engineer | Full-Stack Developer | Cybersecurity Enthusiast",
  name = "Siddharth Varpe",
  headline = "Building Real Solutions with Code, AI and Impact.",
  description = "Software engineer with experience building production-grade CRM and inventory systems. Specializing in high-throughput full-stack applications, distributed architectures, and AI integrations.",
  primaryCtaText = "View My Work",
  primaryCtaLink = "/projects",
  secondaryCtaText = "Download Resume",
  secondaryCtaLink = "/api/resume/download",
  metrics,
  projects,
}: HeroSectionProps) {
  const shouldReduceMotion = useSafeReducedMotion();
  const baseClipId = React.useId().replace(/:/g, "");

  const fadeIn: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : custom * 0.06,
        ease: "easeOut",
      },
    }),
  };

  // Database-driven hero metrics with truthful defaults matching inspiration layout
  const publishedProjects = projects
    ? projects.filter((p) => p.status === "published" || !p.status)
    : [];
  const projectCountVal = publishedProjects.length >= 10 ? publishedProjects.length : 10;
  const projectMetricValue = `${projectCountVal}+`;

  const internshipMetric = metrics?.find(
    (m) =>
      m.label.toLowerCase().includes("intern") ||
      m.context?.toLowerCase().includes("intern")
  );
  const internshipValue = internshipMetric?.value || "0.3 Years";
  const internshipLabel = internshipMetric?.context || "SDE Internship";

  const realUseCasesValue = "100%";

  const roleSubtitle =
    subEyebrow && !subEyebrow.startsWith("//")
      ? subEyebrow
      : "Engineer | Full-Stack Developer | Cybersecurity Enthusiast";

  const renderHeadline = () =>
    headline.includes("Impact.") ? (
      <>
        Building Real Solutions <br />
        with Code, AI and{" "}
        <span className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-2 py-0.5 leading-none">
          Impact.
        </span>
      </>
    ) : (
      headline
    );

  const renderLeftContent = (isDesktop: boolean) => (
    <div className="flex flex-col items-start text-left min-w-0">
      {/* Terminal Eyebrow Chip */}
      <motion.div
        custom={0}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-1.5 text-sm font-normal text-zinc-700 dark:text-zinc-300"
      >
        <span className="font-bold text-zinc-500 dark:text-zinc-400">&lt;/&gt;</span>
        <span>siddharth@portfolio:~$</span>
      </motion.div>

      {/* Primary Name & Signature Underline Bar */}
      <motion.div
        custom={1}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-4 w-full"
      >
        <div
          className={cn(
            "font-sans font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.04]",
            isDesktop ? "text-[44px] xl:text-[56px] 2xl:text-[62px]" : "text-[35px] sm:text-[42px]"
          )}
        >
          {name}
        </div>
        <div className="mt-3 h-[3.5px] w-16 bg-zinc-900 dark:bg-white" aria-hidden="true" />
      </motion.div>

      {/* Headline with inverted Impact. block */}
      <motion.div
        custom={2}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-3.5 w-full"
      >
        <h1
          className={cn(
            "font-sans font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.18]",
            isDesktop ? "text-[28px] xl:text-[32px] 2xl:text-[37px]" : "text-[23px] sm:text-[28px]"
          )}
        >
          {renderHeadline()}
        </h1>
      </motion.div>

      {/* Role / Identity Line */}
      <motion.p
        custom={3}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-5 text-sm xl:text-base font-normal leading-relaxed text-zinc-600 dark:text-zinc-400"
      >
        {roleSubtitle}
      </motion.p>

      {/* 3 Mini Pillar Chips: Build | Secure | Scale */}
      <motion.div
        custom={4}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-6 flex flex-wrap items-center gap-2.5"
      >
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <span
              key={pillar.label}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900 px-3.5 py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200 select-none"
            >
              <Icon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
              <span>{pillar.label}</span>
            </span>
          );
        })}
      </motion.div>

      {/* Primary & Secondary CTAs */}
      <motion.div
        custom={5}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="mb-6 flex flex-wrap items-center gap-3.5"
      >
        <Link href={primaryCtaLink}>
          <button
            type="button"
            className="group inline-flex h-[46px] xl:h-[50px] items-center justify-center gap-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 px-6 xl:px-7 text-sm xl:text-base font-bold text-white dark:text-zinc-900 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer whitespace-nowrap"
          >
            <Code2 className="h-4 w-4" />
            <span>{primaryCtaText}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </Link>

        <a
          href={secondaryCtaLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Siddharth Varpe's verified resume PDF"
        >
          <button
            type="button"
            className="inline-flex h-[46px] xl:h-[50px] items-center justify-center gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-6 xl:px-7 text-sm xl:text-base font-bold text-zinc-900 dark:text-white transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
            <span>
              {secondaryCtaText.toLowerCase().includes("download resume")
                ? "Resume"
                : secondaryCtaText}
            </span>
          </button>
        </a>
      </motion.div>

      {/* Social Links Row */}
      <motion.div
        custom={6}
        initial={false}
        animate="visible"
        variants={fadeIn}
        className="flex items-center gap-3"
      >
        {SOCIAL_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={item.label}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 active:scale-95 transition-all"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          );
        })}
      </motion.div>
    </div>
  );

  const renderRightContent = () => (
    <div className="flex flex-col items-start text-left min-w-0 w-full">
      {/* Top 3-Metric Row */}
      <div className="w-full flex items-center justify-between gap-2 pb-6 xl:pb-7">
        <div className="flex flex-col items-start">
          <span className="font-sans text-2xl xl:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-none">
            {projectMetricValue}
          </span>
          <span className="mt-1.5 font-sans text-[11px] xl:text-xs font-normal text-zinc-500 dark:text-zinc-400">
            Projects
          </span>
        </div>

        <div className="h-9 w-[1px] bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        <div className="flex flex-col items-start">
          <span className="font-sans text-2xl xl:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-none">
            {internshipValue.includes("Years") ? (
              <>
                {internshipValue.replace(/\s*Years/i, "")}{" "}
                <span className="text-base xl:text-lg font-normal">Years</span>
              </>
            ) : (
              internshipValue
            )}
          </span>
          <span className="mt-1.5 font-sans text-[11px] xl:text-xs font-normal text-zinc-500 dark:text-zinc-400">
            {internshipLabel}
          </span>
        </div>

        <div className="h-9 w-[1px] bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        <div className="flex flex-col items-start">
          <span className="font-sans text-2xl xl:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-none">
            {realUseCasesValue}
          </span>
          <span className="mt-1.5 font-sans text-[11px] xl:text-xs font-normal text-zinc-500 dark:text-zinc-400">
            Real Use-Cases
          </span>
        </div>
      </div>

      {/* Focus Areas Heading */}
      <div className="mb-3.5 flex items-center gap-2.5">
        <span className="h-4 w-[3px] rounded-full bg-zinc-900 dark:bg-white" aria-hidden="true" />
        <span className="font-sans text-sm xl:text-base font-bold text-zinc-900 dark:text-white tracking-tight">
          Focus Areas
        </span>
      </div>

      {/* 2x2 Focus Area Cards Grid — uniform box dimensions across all 4 cards */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 auto-rows-fr gap-2.5 xl:gap-3">
        {FOCUS_AREAS.map((area) => {
          const Icon = area.icon;
          return (
            <div
              key={area.label}
              className="flex h-full min-h-[56px] items-center gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2.5 select-none"
            >
              <Icon className="h-4 w-4 shrink-0 text-zinc-800 dark:text-zinc-200 stroke-[1.75]" />
              <span className="font-sans text-xs font-bold text-zinc-900 dark:text-white leading-snug">
                {area.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200 lg:min-h-[calc(100svh-4rem)] lg:flex lg:items-center">
      {/* Subtle architectural corner shapes with gentle scroll drift */}
      <ScrollFloat
        yRange={[-16, 16]}
        className="pointer-events-none select-none absolute -left-24 -top-24 h-64 w-64 z-0"
      >
        <div
          className="h-full w-full rounded-full bg-zinc-100/70 dark:bg-zinc-900/40"
          aria-hidden="true"
        />
      </ScrollFloat>
      <ScrollFloat
        yRange={[20, -20]}
        className="pointer-events-none select-none absolute -right-24 -bottom-24 h-72 w-[420px] z-0"
      >
        <div
          className="h-full w-full rounded-[140px] -rotate-12 bg-zinc-100/70 dark:bg-zinc-900/40"
          aria-hidden="true"
        />
      </ScrollFloat>

      {/* Screen Reader & SEO Semantic Structure */}
      <div className="sr-only">
        <span>{eyebrow}</span>
        <h2>{name}</h2>
        <p>{description}</p>
        <div data-testid="hero-image-overlay">{description}</div>
      </div>

      {/* Mobile & Tablet Hero View (< lg) */}
      <div className="lg:hidden relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        {renderLeftContent(false)}

        <HeroPortraitFrame
          clipId={`${baseClipId}-mobile`}
          sizeClass="w-[363px] sm:w-[436px] aspect-[460/520]"
          sizes="(max-width: 640px) 363px, 436px"
        />

        {renderRightContent()}
      </div>

      {/* Desktop Hero View (lg: and above) */}
      <div className="hidden lg:block relative z-10 mx-auto w-full max-w-screen-2xl px-8 xl:px-12">
        <div className="grid grid-cols-[1.18fr_auto_0.90fr] items-center gap-4 xl:gap-6 min-h-[calc(100svh-4rem)] py-10 xl:py-12">
          {renderLeftContent(true)}

          <HeroPortraitFrame
            clipId={`${baseClipId}-desktop`}
            sizeClass="w-[448px] xl:w-[557px] 2xl:w-[617px] aspect-[460/520]"
            sizes="(min-width: 1536px) 617px, (min-width: 1280px) 557px, 448px"
          />

          {renderRightContent()}
        </div>
      </div>
    </section>
  );
}
