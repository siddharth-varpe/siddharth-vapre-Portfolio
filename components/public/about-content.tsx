"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Brain,
  Layers,
  GraduationCap,
  BookOpen,
  Code2,
  Briefcase,
  Target,
  ShieldCheck,
  Terminal,
  Network,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { Reveal, ScrollFloat, StaggerGroup, StaggerItem } from "@/components/motion";
import type {
  AboutSectionConfig,
  ResolvedAboutMetric,
  ProfileDocument,
} from "@/types";

interface AboutContentProps {
  config: AboutSectionConfig;
  metrics?: ResolvedAboutMetric[];
  profile: ProfileDocument | null;
}

/**
 * Architectural concentric ring frame with two hollow orbital nodes behind the About portrait.
 */
function AboutPortraitBackdrop() {
  return (
    <svg
      viewBox="0 0 440 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle circular tinted plate */}
      <circle
        cx="220"
        cy="220"
        r="192"
        className="fill-zinc-100/80 dark:fill-zinc-900/55"
      />
      {/* Outer & inner concentric orbital rings */}
      <circle
        cx="220"
        cy="220"
        r="192"
        strokeWidth="1"
        className="stroke-zinc-300/80 dark:stroke-zinc-700/70"
      />
      <circle
        cx="216"
        cy="224"
        r="204"
        strokeWidth="1.2"
        className="stroke-zinc-900/75 dark:stroke-zinc-400/70"
      />
      <circle
        cx="225"
        cy="215"
        r="202"
        strokeWidth="0.9"
        className="stroke-zinc-400/60 dark:stroke-zinc-700/60"
      />

      {/* Two subtle hollow circular orbit nodes (top & right rim) */}
      <circle
        cx="226"
        cy="21"
        r="4"
        strokeWidth="1.75"
        className="fill-white dark:fill-[#091019] stroke-zinc-900 dark:stroke-zinc-200"
      />
      <circle
        cx="420"
        cy="224"
        r="4"
        strokeWidth="1.75"
        className="fill-white dark:fill-[#091019] stroke-zinc-900 dark:stroke-zinc-200"
      />
    </svg>
  );
}

/**
 * Vector illustration of a developer/explorer looking toward a summit trail,
 * styled to adapt cleanly across light and dark themes above the footer.
 */
function WhatsNextIllustration() {
  return (
    <svg
      viewBox="0 0 600 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block pointer-events-none select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="whatsNextSun" x1="435" y1="30" x2="435" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="whatsNextMtnRight" x1="435" y1="115" x2="540" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.90" />
          <stop offset="100%" stopColor="#475569" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id="whatsNextMtnLeft" x1="340" y1="140" x2="290" y2="415" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Soft sky sun halo behind peak */}
      <circle cx="435" cy="126" r="94" fill="url(#whatsNextSun)" />

      {/* Minimalist sky clouds */}
      <path
        d="M 52 94 C 60 82, 76 80, 90 86 C 100 68, 126 65, 140 79 C 154 73, 170 81, 174 96 Z"
        className="fill-zinc-100/75 dark:fill-slate-800/45 stroke-zinc-400/80 dark:stroke-slate-500/65"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 516 174 C 522 167, 533 166, 541 170 C 549 160, 565 161, 573 171 C 581 169, 590 173, 594 180"
        className="stroke-zinc-400/75 dark:stroke-slate-500/65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 192 224 C 201 215, 216 214, 226 220 C 235 211, 250 212, 258 222"
        className="stroke-zinc-400/65 dark:stroke-slate-600/65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Far background mountain range (anchored cleanly to bottom y=470) */}
      <path
        d="M 120 420 L 258 282 L 336 330 L 422 214 L 516 292 L 600 248 L 600 470 L 120 470 Z"
        className="fill-zinc-200/65 dark:fill-slate-800/65"
      />

      {/* Main mountain peak: sunlit left slope + shaded right slope */}
      <path
        d="M 218 440 L 326 286 L 372 246 L 435 124 L 422 260 L 390 440 Z"
        fill="url(#whatsNextMtnLeft)"
        className="stroke-zinc-600/70 dark:stroke-slate-400/65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M 435 124 L 502 226 L 552 272 L 600 326 L 600 470 L 380 470 L 422 260 Z"
        fill="url(#whatsNextMtnRight)"
        className="stroke-zinc-600/70 dark:stroke-slate-400/65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Secondary foreground-right ridge grounded to bottom */}
      <path
        d="M 235 450 L 322 332 L 372 362 L 420 470 L 235 470 Z"
        className="fill-zinc-300/70 dark:fill-slate-800/80 stroke-zinc-500/60 dark:stroke-slate-500/55"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Summit flagpole & waving flag */}
      <line
        x1="435"
        y1="124"
        x2="435"
        y2="68"
        className="stroke-zinc-900 dark:stroke-white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 435 70 C 448 65, 460 74, 474 70 C 468 77, 468 84, 474 89 C 460 85, 448 91, 435 87 Z"
        className="fill-zinc-900 dark:fill-white"
      />

      {/* Winding summit trail (tapered ribbon silhouette for 3D depth) */}
      <path
        d="M 244 432 C 296 410, 386 402, 404 378 C 420 356, 360 334, 382 308 C 402 284, 488 272, 492 244 C 496 220, 424 206, 422 180 C 420 158, 429 140, 435 126"
        className="stroke-white dark:stroke-[#091019]"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 244 432 C 296 410, 386 402, 404 378 C 420 356, 360 334, 382 308 C 402 284, 488 272, 492 244 C 496 220, 424 206, 422 180 C 420 158, 429 140, 435 126"
        className="stroke-zinc-500/75 dark:stroke-slate-400/75"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Milestone markers along the ascent path */}
      {[
        { cx: 332, cy: 404, r: 7 },
        { cx: 386, cy: 304, r: 6 },
        { cx: 490, cy: 242, r: 5.5 },
        { cx: 423, cy: 178, r: 4.5 },
      ].map((m) => (
        <g key={`${m.cx}-${m.cy}`}>
          <circle
            cx={m.cx}
            cy={m.cy}
            r={m.r}
            className="fill-zinc-900 dark:fill-white stroke-white dark:stroke-[#091019]"
            strokeWidth="2"
          />
          <circle cx={m.cx} cy={m.cy} r={m.r * 0.34} className="fill-white dark:fill-zinc-900" />
        </g>
      ))}

      {/* Developer / Explorer Figure in Hoodie & Backpack standing behind foreground ridge */}
      <g transform="translate(132, 136)">
        {/* Hair & profile silhouette (always dark hair with crisp contrast rim) */}
        <path
          d="M 56 26 C 50 15, 60 5, 75 5 C 88 5, 97 11, 99 19 C 103 17, 107 21, 103 26 C 105 33, 101 39, 96 41 L 94 50 L 72 50 L 68 38 C 61 38, 54 33, 56 26 Z"
          className="fill-zinc-900 dark:fill-slate-950 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="1.8"
        />
        {/* Profile cheek/neck */}
        <path
          d="M 92 24 C 98 25, 101 30, 100 35 C 99 39, 95 42, 91 42 L 89 51 L 80 51 L 82 38 C 87 36, 90 30, 92 24 Z"
          className="fill-white dark:fill-slate-200 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Hoodie & upper jacket */}
        <path
          d="M 52 54 C 62 46, 92 48, 106 60 L 122 94 L 112 154 L 46 154 L 38 90 Z"
          className="fill-white dark:fill-slate-200 stroke-zinc-900 dark:stroke-slate-300"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Hood fold */}
        <path
          d="M 58 54 C 66 64, 84 64, 92 54"
          className="stroke-zinc-900 dark:stroke-slate-800"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Right arm resting casually in pocket */}
        <path
          d="M 92 68 C 108 80, 118 98, 114 124 C 110 138, 98 148, 88 156"
          className="stroke-zinc-900 dark:stroke-slate-800"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Structured dark backpack */}
        <path
          d="M 16 74 C 14 60, 26 52, 42 52 L 68 52 C 80 52, 86 62, 84 78 L 80 148 C 79 156, 72 162, 62 162 L 24 162 C 14 162, 9 154, 10 144 Z"
          className="fill-zinc-900 dark:fill-slate-800 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 14 90 C 34 100, 60 100, 82 90"
          className="stroke-white dark:stroke-slate-300"
          strokeWidth="2.2"
          fill="none"
        />
        <rect x="24" y="82" width="8" height="48" rx="2" className="fill-white dark:fill-slate-200" />
        <rect x="54" y="82" width="8" height="48" rx="2" className="fill-white dark:fill-slate-200" />
        <rect
          x="22"
          y="108"
          width="12"
          height="8"
          rx="1.5"
          className="fill-zinc-300 dark:fill-slate-600 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="1.4"
        />
        <rect
          x="52"
          y="108"
          width="12"
          height="8"
          rx="1.5"
          className="fill-zinc-300 dark:fill-slate-600 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="1.4"
        />

        {/* Tapered trousers tucked behind rocky ridge crest */}
        <path
          d="M 38 158 L 110 152 L 106 286 L 78 286 L 70 206 L 56 292 L 28 292 Z"
          className="fill-zinc-900 dark:fill-slate-800 stroke-zinc-900 dark:stroke-slate-200"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* Foreground rocky ridge silhouette along bottom edge */}
      <path
        d="M 0 470 L 38 442 L 88 446 L 146 400 L 238 410 L 320 400 L 412 426 L 506 406 L 600 434 L 600 470 Z"
        className="fill-white dark:fill-[#091019] stroke-zinc-900 dark:stroke-slate-300"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 38 442 L 106 470 L 0 470 Z M 224 410 L 320 400 L 376 470 L 242 470 Z M 428 422 L 506 406 L 560 470 L 444 470 Z"
        className="fill-zinc-900 dark:fill-slate-800"
      />

      {/* Foreground botanical grass & leaves */}
      <g className="fill-zinc-900 dark:fill-slate-300">
        <path d="M 48 442 C 44 426, 36 416, 26 412 C 38 416, 46 428, 50 442 Z" />
        <path d="M 50 442 C 54 424, 64 414, 74 411 C 62 416, 54 426, 52 442 Z" />
        <path d="M 332 444 C 326 424, 316 410, 304 404 C 318 410, 328 426, 334 444 Z" />
        <path d="M 334 444 C 339 420, 350 406, 364 400 C 350 408, 340 424, 336 444 Z" />
        <path d="M 534 432 C 532 404, 540 378, 558 356 C 542 380, 536 406, 536 432 Z" />
        <path d="M 536 428 C 524 408, 510 398, 494 394 C 510 400, 524 412, 534 430 Z" />
        <path d="M 538 422 C 552 402, 568 390, 586 386 C 568 392, 552 406, 540 424 Z" />
      </g>
    </svg>
  );
}

export function AboutContent({ config, profile }: AboutContentProps) {
  if (!config.enabled) return null;

  const fullName = profile?.name || "Siddharth Varpe";
  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts.slice(0, -1).join(" ") || fullName;
  const lastName = nameParts.length > 1 ? `${nameParts[nameParts.length - 1]}.` : "";

  const interestAreas = [
    "Full-Stack Development",
    "Python",
    "AI / GenAI",
    "Cybersecurity",
  ];

  const journeyMilestones = [
    {
      id: "school",
      period: "2021 – 2022",
      title: "School",
      institution: "Devgad Vidyalay Hiwargaon Pawasa",
      details: "SSC, Science.",
      icon: GraduationCap,
    },
    {
      id: "jr-college",
      period: "2022 – 2024",
      title: "Junior College",
      institution: "Shramik Junior College",
      details: "HSC, Science.",
      icon: BookOpen,
    },
    {
      id: "engineering",
      period: "2024 – 2028",
      title: "Engineering",
      institution: "Ajeenkya DY Patil School of Engineering",
      details: "B.E. in Electronics & Telecommunication Engineering.",
      icon: Code2,
    },
    {
      id: "technical-learning",
      period: "Nov 2024 – Nov 2029",
      title: "Technical Learning",
      institution: "NxtWave – CCBP 4.0 Academy",
      details: "Programming, Full-Stack Development, and 4.0 Technologies.",
      icon: Layers,
    },
    {
      id: "internship",
      period: "15 Jul 2026 – 15 Oct 2026",
      title: "Internship",
      institution: "Opstech Solution Pvt. Ltd.",
      details:
        "Software Developer Intern (3 months) – Worked on CRM and inventory systems, APIs and workflow automation.",
      icon: Briefcase,
    },
  ];

  const approachPrinciples = [
    {
      id: "solve-problems",
      number: "01.",
      title: "Solve Real Problems",
      description:
        "Build software that makes everyday business operations easier and more efficient.",
      icon: Target,
    },
    {
      id: "beyond-interface",
      number: "02.",
      title: "Think Beyond the Interface",
      description:
        "Understand frontend, backend, APIs, databases and how the pieces work together.",
      icon: Layers,
    },
    {
      id: "keep-learning",
      number: "03.",
      title: "Keep Learning",
      description:
        "Develop engineering fundamentals, explore new technologies and improve through practical work.",
      icon: BookOpen,
    },
  ];

  const areasOfInterest = [
    {
      id: "software-engineering",
      title: "Software Engineering",
      description: "Building practical applications and solving real-world problems.",
      icon: Code2,
    },
    {
      id: "full-stack",
      title: "Full-Stack Development",
      description: "Understanding and building end-to-end web applications.",
      icon: Layers,
    },
    {
      id: "ai-genai",
      title: "AI & Generative AI",
      description: "Exploring AI-powered applications and intelligent solutions.",
      icon: Brain,
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity",
      description: "Learning about security, secure engineering and protecting systems.",
      icon: ShieldCheck,
    },
    {
      id: "python",
      title: "Python Development",
      description: "Exploring Python for software development and practical applications.",
      icon: Terminal,
    },
    {
      id: "systems-networking",
      title: "Systems & Networking",
      description: "Developing foundations in operating systems, networking and system design.",
      icon: Network,
    },
  ];

  const whatsNextInterests = [
    { label: "Software Engineering", icon: Code2 },
    { label: "Full-Stack Development", icon: Layers },
    { label: "Python", icon: Terminal },
    { label: "Applied AI", icon: Brain },
    { label: "Cybersecurity", icon: ShieldCheck },
  ];

  return (
    <div className="relative w-full overflow-clip bg-white dark:bg-[#091019] text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      {/* ========================================================================= */}
      {/* 1. ABOUT HERO SECTION (3-COLUMN MONOCHROME ARCHITECTURAL LAYOUT)          */}
      {/* ========================================================================= */}
      <section
        aria-label="About Hero"
        className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200 lg:min-h-[calc(100svh-4rem)] lg:flex lg:flex-col"
      >
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-10 lg:py-8 xl:py-10 lg:flex-1 lg:flex lg:flex-col">
          {/* Top Header Meta Row: ABOUT ME (Left) & PROFILE / 01 (Right) */}
          <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10 lg:mb-6">
            <div className="flex items-center gap-3">
              <span
                className="w-7 h-[2px] bg-zinc-900 dark:bg-white inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300">
                {config.eyebrow || "ABOUT ME"}
              </span>
            </div>

            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
              PROFILE / 01
            </span>
          </div>

          <div className="lg:my-auto grid grid-cols-1 lg:grid-cols-[1.06fr_auto_1fr] items-center gap-10 lg:gap-4 xl:gap-6 2xl:gap-10">
            {/* =============================================================== */}
            {/* LEFT COLUMN: Name, Track Subtitle, Bio, Internship Snapshot      */}
            {/* =============================================================== */}
            <div className="min-w-0 lg:self-stretch lg:flex lg:flex-col lg:justify-between lg:py-6 xl:py-8">
              <div>
                <h1 className="font-sans text-[38px] sm:text-[46px] lg:text-[44px] xl:text-[56px] 2xl:text-[62px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.04]">
                  <span className="block">{firstName}</span>
                  {lastName && <span className="block">{lastName}</span>}
                </h1>

                <div
                  className="mt-3.5 h-[4px] w-16 rounded-full bg-zinc-900 dark:bg-white"
                  aria-hidden="true"
                />

                <div className="mt-5 space-y-1.5">
                  <div className="font-sans text-xs xl:text-[13px] font-bold uppercase tracking-[0.16em] text-zinc-900 dark:text-zinc-100">
                    SOFTWARE ENGINEER
                  </div>
                  <div className="font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                    PYTHON • FULL-STACK • AI / GENAI
                  </div>
                </div>

                <p className="mt-5 font-sans text-sm sm:text-[15px] xl:text-base font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                  I build software that makes business operations faster and easier, from full-stack
                  CRM and inventory platforms to AI-powered applications. I enjoy turning practical
                  problems into useful, well-built products.
                </p>
              </div>

              {/* Hairline Divider + Internship Experience Callout */}
              <div className="mt-7 lg:mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 max-w-md">
                <div className="font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  EX-SDE INTERN
                </div>
                <div className="mt-1.5 font-sans text-[15px] xl:text-[17px] font-bold text-zinc-900 dark:text-white">
                  Opstech Solution Pvt. Ltd.
                </div>
                <div className="mt-1 font-sans text-xs xl:text-[13px] font-normal text-zinc-500 dark:text-zinc-400">
                  15 July – 15 October 2026 · 3 months
                </div>
              </div>
            </div>

            {/* =============================================================== */}
            {/* CENTER COLUMN: Concentric Rings with Orbit Nodes & Portrait     */}
            {/* =============================================================== */}
            <div className="relative mx-auto flex items-center justify-center w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] lg:w-[448px] lg:h-[448px] xl:w-[556px] xl:h-[556px] 2xl:w-[616px] 2xl:h-[616px] shrink-0">
              <ScrollFloat
                yRange={[8, -8]}
                className="absolute inset-0 w-full h-full pointer-events-none select-none"
              >
                <AboutPortraitBackdrop />
              </ScrollFloat>

              {/* Framed Portrait Container */}
              <div className="relative z-10 w-[224px] sm:w-[288px] lg:w-[314px] xl:w-[390px] 2xl:w-[432px] aspect-square rounded-2xl overflow-hidden border-2 border-white dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800/90">
                <Image
                  src={
                    !config.portraitAsset || config.portraitAsset === "/images/about/siddharth-about-hero.jpg"
                      ? "/images/siddharth-portrait-hero-v2.png"
                      : config.portraitAsset
                  }
                  alt="Siddharth Varpe — Software Engineer"
                  fill
                  quality={95}
                  sizes="(min-width: 1536px) 432px, (min-width: 1280px) 390px, (min-width: 1024px) 314px, (min-width: 640px) 288px, 224px"
                  priority
                  className="object-contain object-bottom pt-3 select-none"
                />
              </div>

              {/* Bottom Ring Architectural Labels */}
              <span
                className="hidden sm:block pointer-events-none select-none absolute bottom-[2.2%] left-[11%] font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400 z-20"
                aria-hidden="true"
              >
                SIDDHARTH VARPE
              </span>
              <span
                className="hidden sm:block pointer-events-none select-none absolute bottom-[2.2%] right-[9%] font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400 z-20"
                aria-hidden="true"
              >
                SOFTWARE ENGINEER
              </span>
            </div>

            {/* =============================================================== */}
            {/* RIGHT COLUMN: Tagline, Statement Headline, Interests & Education */}
            {/* =============================================================== */}
            <div className="min-w-0 lg:self-stretch lg:flex lg:flex-col lg:justify-between lg:py-6 xl:py-8">
              <div>
                <div className="font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-3.5">
                  PYTHON <span className="mx-1.5 text-zinc-300 dark:text-zinc-700">|</span> FULL-STACK{" "}
                  <span className="mx-1.5 text-zinc-300 dark:text-zinc-700">|</span> AI / GENAI
                </div>

                <h2 className="font-sans text-[26px] sm:text-[30px] lg:text-[28px] xl:text-[34px] 2xl:text-[38px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.16]">
                  <span className="block">Building software</span>
                  <span className="block">that makes work</span>
                  <span className="mt-2 inline-block min-w-[168px] sm:min-w-[196px] rounded-md bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3.5 py-1 leading-tight">
                    easier.
                  </span>
                </h2>

                <p className="mt-5 font-sans text-sm sm:text-[15px] xl:text-base font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                  From business platforms to AI-powered applications, my focus is on practical
                  solutions, thoughtful design and reliable engineering.
                </p>

                {/* Areas of Interest */}
                <div className="mt-6">
                  <div className="font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    AREAS OF INTEREST
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5 max-w-[380px]">
                    {interestAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-1.5 font-sans text-xs xl:text-[13px] font-bold text-zinc-900 dark:text-white"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hairline Divider + Education Callout */}
              <div className="mt-7 lg:mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 max-w-md">
                <div className="font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.16em] text-zinc-900 dark:text-zinc-100">
                  B.E. ELECTRONICS &amp; TELECOMMUNICATION
                </div>
                <div className="mt-1 font-sans text-xs xl:text-[13px] font-normal text-zinc-500 dark:text-zinc-400">
                  Ajeenkya DY Patil School of Engineering · 2024–2028
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MY JOURNEY HORIZONTAL TIMELINE SECTION                                 */}
      {/* ========================================================================= */}
      <section
        id="journey"
        aria-label="My Journey"
        className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#080e18] text-zinc-900 dark:text-white transition-colors duration-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Header Block */}
          <Reveal yOffset={14}>
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-200">
                  MY JOURNEY
                </span>
                <span
                  className="w-16 sm:w-20 h-[1px] bg-zinc-400 dark:bg-zinc-600 inline-block shrink-0"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
                <span>Learning, Building, </span>
                <span className="inline-block rounded-none bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 leading-tight">
                  Growing.
                </span>
              </h2>

              <p className="mt-3 font-sans text-xs sm:text-sm font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                A journey shaped by education, continuous learning and building practical software.
              </p>
            </div>
          </Reveal>

          {/* Desktop 5-Column Horizontal Timeline & Mobile Vertical Fallback */}
          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-0"
          >
            {journeyMilestones.map((item, idx) => {
              const Icon = item.icon;
              const isFirst = idx === 0;
              const isLast = idx === journeyMilestones.length - 1;

              return (
                <StaggerItem key={item.id} className="relative flex flex-col">
                  {/* Top Desktop Icon Box + Horizontal Connector Line with Bullseye Node */}
                  <div className="hidden lg:flex flex-col items-center">
                    <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl border border-zinc-300/90 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white transition-transform duration-200 hover:-translate-y-0.5">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>

                    <div className="relative flex h-5 w-full items-center justify-center">
                      {!isFirst && (
                        <span
                          className="absolute left-0 right-1/2 top-1/2 h-[1px] -translate-y-1/2 bg-zinc-800 dark:bg-zinc-400"
                          aria-hidden="true"
                        />
                      )}
                      {!isLast && (
                        <span
                          className="absolute left-1/2 right-0 top-1/2 h-[1px] -translate-y-1/2 bg-zinc-800 dark:bg-zinc-400"
                          aria-hidden="true"
                        />
                      )}

                      <span
                        className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-900 dark:border-zinc-200 bg-zinc-50 dark:bg-[#080e18]"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-white" />
                      </span>
                    </div>
                  </div>

                  {/* Content Body (Subtle Vertical Dividers Between Desktop Columns) */}
                  <div
                    className={`mt-0 lg:mt-6 flex-1 lg:px-5 ${!isFirst ? "lg:border-l lg:border-zinc-200/90 dark:lg:border-zinc-800/80" : ""
                      }`}
                  >
                    <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:dark:bg-transparent lg:p-0">
                      {/* Mobile Header Icon + Date Pill Row */}
                      <div className="flex items-center gap-3 lg:block">
                        <div className="flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                        </div>

                        <div className="inline-flex items-center justify-center rounded-md bg-zinc-200/75 dark:bg-zinc-800 px-3 py-1 font-sans text-[11px] font-bold text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                          {item.period}
                        </div>
                      </div>

                      <h3 className="mt-3 font-sans text-base sm:text-lg font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                        {item.title}
                      </h3>

                      <div className="mt-1.5 font-sans text-xs sm:text-[13px] font-normal text-zinc-700 dark:text-zinc-300 leading-snug">
                        {item.institution}
                      </div>

                      <p className="mt-2 font-sans text-xs font-normal text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MY APPROACH SECTION                                                    */}
      {/* ========================================================================= */}
      <section
        id="approach"
        aria-label="My Approach"
        className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal yOffset={14}>
            <div className="max-w-3xl mb-10 sm:mb-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-200">
                  MY APPROACH
                </span>
                <span
                  className="w-16 sm:w-20 h-[1px] bg-zinc-400 dark:bg-zinc-600 inline-block shrink-0"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
                <span>How I Approach </span>
                <span className="inline-block rounded-none bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 leading-tight">
                  Engineering.
                </span>
              </h2>

              <p className="mt-3 font-sans text-xs sm:text-sm font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Good software starts with understanding the problem and ends with something useful.
              </p>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-5 lg:gap-6"
          >
            {approachPrinciples.map((principle) => {
              const Icon = principle.icon;
              return (
                <StaggerItem key={principle.id} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 p-6 sm:p-7 transition-all duration-200">
                    <div>
                      <div className="flex items-center gap-3.5 mb-5">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 dark:border-zinc-700 bg-zinc-100/90 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <span className="font-sans text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-tight tabular-nums">
                          {principle.number}
                        </span>
                      </div>

                      <h3 className="font-sans text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                        {principle.title}
                      </h3>

                      <p className="mt-2.5 font-sans text-xs sm:text-[13px] font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {principle.description}
                      </p>
                    </div>

                    <div
                      className="mt-6 h-[3px] w-10 rounded-full bg-zinc-900 dark:bg-white"
                      aria-hidden="true"
                    />
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. AREAS OF INTEREST SECTION                                              */}
      {/* ========================================================================= */}
      <section
        id="interests"
        aria-label="Areas of Interest"
        className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#080e18] text-zinc-900 dark:text-white transition-colors duration-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal yOffset={14}>
            <div className="max-w-3xl mb-10 sm:mb-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-200">
                  AREAS OF INTEREST
                </span>
                <span
                  className="w-16 sm:w-20 h-[1px] bg-zinc-400 dark:bg-zinc-600 inline-block shrink-0"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
                <span>Curious About. </span>
                <span className="inline-block rounded-none bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 leading-tight">
                  Driven to Explore.
                </span>
              </h2>

              <p className="mt-3 font-sans text-xs sm:text-sm font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                The fields of technology that inspire me to learn, experiment and build meaningful
                solutions.
              </p>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.055}
            className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-5 lg:gap-6"
          >
            {areasOfInterest.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.id} className="h-full">
                  <div className="flex h-full items-stretch gap-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 p-5 sm:p-6 transition-all duration-200">
                    {/* Left Icon Box */}
                    <div className="flex items-center shrink-0">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200/80 dark:border-zinc-700 bg-zinc-100/90 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                        aria-hidden="true"
                      >
                        <Icon className="h-7 w-7" strokeWidth={1.75} />
                      </div>
                    </div>

                    {/* Vertical Hairline Separator */}
                    <div
                      className="w-[1px] self-stretch bg-zinc-200/80 dark:bg-zinc-800 shrink-0"
                      aria-hidden="true"
                    />

                    {/* Right Title, Description & Bottom Accent Bar */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3 className="font-sans text-base sm:text-lg font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 font-sans text-xs sm:text-[13px] font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div
                        className="mt-4 h-[3px] w-10 rounded-full bg-zinc-900 dark:bg-white"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WHAT'S NEXT SECTION ABOVE FOOTER                                       */}
      {/* ========================================================================= */}
      <section
        id="whats-next"
        aria-label="What's Next"
        className="relative w-full overflow-clip bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200"
      >
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-end gap-8 lg:gap-8 xl:gap-12">
            {/* Left Column: Narrative, Current Interests & Primary Actions */}
            <Reveal yOffset={16}>
              <div className="py-14 sm:py-16 lg:py-20">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-200">
                    WHAT&apos;S NEXT
                  </span>
                  <span
                    className="w-16 sm:w-20 h-[1px] bg-zinc-400 dark:bg-zinc-600 inline-block shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[40px] xl:text-[44px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.16]">
                  <span className="block">Still Learning. Still Building.</span>
                  <span className="mt-1.5 inline-block rounded-none bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3.5 py-0.5 leading-tight">
                    Always Moving Forward.
                  </span>
                </h2>

                <p className="mt-4 font-sans text-sm sm:text-base font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                  I&apos;m looking to turn what I&apos;ve learned into meaningful engineering work,
                  collaborate with great teams and keep building software that solves real problems.
                </p>

                {/* Current Interests Block between Hairline Dividers */}
                <div className="my-6 py-5 border-y border-zinc-200/80 dark:border-zinc-800/80 max-w-xl">
                  <div className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-zinc-900 dark:text-zinc-200 mb-3.5">
                    CURRENTLY INTERESTED IN
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {whatsNextInterests.map((item) => {
                      const Icon = item.icon;
                      return (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 font-sans text-xs sm:text-[13px] font-bold text-zinc-900 dark:text-zinc-100 select-none"
                        >
                          <Icon
                            className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300"
                            strokeWidth={1.75}
                          />
                          <span>{item.label}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link href="/contact">
                    <button
                      type="button"
                      className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 px-6 text-sm font-bold text-white dark:text-zinc-900 transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <span>Let&apos;s Connect</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </Link>

                  <a
                    href="/api/resume/download"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download Siddharth Varpe's resume PDF"
                  >
                    <button
                      type="button"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-6 text-sm font-bold text-zinc-900 dark:text-white transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                      <span>Download Resume</span>
                    </button>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Summit Explorer Illustration anchored flush above footer */}
            <div className="relative w-full max-w-[560px] lg:max-w-none mx-auto lg:mx-0 pt-2 lg:pt-6">
              <ScrollFloat yRange={[8, 0]} className="w-full">
                <WhatsNextIllustration />
              </ScrollFloat>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
