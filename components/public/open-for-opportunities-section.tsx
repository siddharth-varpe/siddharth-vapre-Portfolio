import * as React from "react";
import Link from "next/link";
import {
  Briefcase,
  Send,
  Download,
  Users,
  Database,
  Zap,
  Sparkles,
  Code2,
  ArrowRight,
} from "lucide-react";
import type {
  OpportunitiesSectionConfig,
  OpportunityBadge,
} from "@/types/models";
import { Reveal, ScrollFloat, StaggerGroup, StaggerItem } from "@/components/motion";

interface OpenForOpportunitiesSectionProps {
  config?: OpportunitiesSectionConfig;
}

/**
 * Monochrome icon selector for specialization pill badges.
 */
function BadgeIcon({ icon }: { icon: OpportunityBadge["icon"] }) {
  switch (icon) {
    case "database":
    case "server":
      return <Database className="w-4 h-4 text-zinc-900 dark:text-zinc-100" strokeWidth={1.75} />;
    case "lightning":
      return <Zap className="w-4 h-4 text-zinc-900 dark:text-zinc-100" strokeWidth={1.75} />;
    case "sparkles":
      return <Sparkles className="w-4 h-4 text-zinc-900 dark:text-zinc-100" strokeWidth={1.75} />;
    case "code":
      return <Code2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" strokeWidth={1.75} />;
    case "users":
    default:
      return <Users className="w-4 h-4 text-zinc-900 dark:text-zinc-100" strokeWidth={1.75} />;
  }
}

/**
 * Architectural monochrome line-art backdrop matching the inspiration layout:
 * subtle circular backdrop, dashed orbital ring with anchor dots, and minimalist laptop.
 */
function OpportunitiesLineArtBackdrop() {
  return (
    <svg
      viewBox="0 0 460 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle circular backdrop behind right composition */}
      <circle
        cx="260"
        cy="138"
        r="128"
        className="fill-zinc-100/75 dark:fill-zinc-800/35"
      />

      {/* Dashed orbital track connecting top/bottom anchor dots */}
      <ellipse
        cx="306"
        cy="135"
        rx="94"
        ry="112"
        strokeDasharray="5 5"
        strokeWidth="1.5"
        className="stroke-zinc-400/80 dark:stroke-zinc-600/80"
      />

      {/* Top & bottom circular anchor nodes visible above/below pill stack */}
      <circle
        cx="306"
        cy="23"
        r="5"
        strokeWidth="2.5"
        className="fill-white dark:fill-zinc-900 stroke-zinc-900 dark:stroke-white"
      />
      <circle
        cx="306"
        cy="247"
        r="5"
        strokeWidth="2.5"
        className="fill-white dark:fill-zinc-900 stroke-zinc-900 dark:stroke-white"
      />

      {/* Minimalist laptop illustration */}
      <ellipse
        cx="110"
        cy="184"
        rx="46"
        ry="5.5"
        className="fill-zinc-200/80 dark:fill-zinc-800/75"
      />
      <rect
        x="70"
        y="110"
        width="80"
        height="56"
        rx="6"
        strokeWidth="3"
        className="fill-white dark:fill-zinc-900 stroke-zinc-900 dark:stroke-white"
      />
      <rect
        x="59"
        y="169"
        width="102"
        height="7"
        rx="3.5"
        strokeWidth="2.5"
        className="fill-white dark:fill-zinc-900 stroke-zinc-900 dark:stroke-white"
      />

      {/* Crisp code chevron mark </> inside laptop screen */}
      <path
        d="M100 132L92 138L100 144"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-zinc-900 dark:stroke-white"
      />
      <path
        d="M113 129L107 147"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-zinc-900 dark:stroke-white"
      />
      <path
        d="M120 132L128 138L120 144"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-zinc-900 dark:stroke-white"
      />

      {/* Three short radiating spark lines at upper-right of laptop */}
      <path
        d="M142 100L143 89"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-zinc-900 dark:stroke-white"
      />
      <path
        d="M154 104L162 95"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-zinc-900 dark:stroke-white"
      />
      <path
        d="M159 115L170 112"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-zinc-900 dark:stroke-white"
      />
    </svg>
  );
}

/**
 * Open For Opportunities Section Component.
 * Monochrome architectural layout matching the portfolio design system:
 * - Full-bleed section wrapper enclosing a clean bordered card container.
 * - Left column: Briefcase badge + eyebrow, two-line inverted accent headline, subtext, and dual CTAs.
 * - Right column: Minimalist laptop & orbital dashed arc paired with 3 staggered specialization pills.
 */
export function OpenForOpportunitiesSection({
  config,
}: OpenForOpportunitiesSectionProps) {
  if (config && config.enabled === false) return null;

  const eyebrow = config?.eyebrow || "OPEN FOR OPPORTUNITIES";
  const titlePrimary =
    config?.titlePrimary || "Ready to engineer high-impact systems";
  const titleAccent = config?.titleAccent || "together.";
  const description =
    config?.description ||
    "Whether you are hiring for full-stack software engineering roles, distributed systems, or AI application development, let's connect.";
  const primaryCtaText = config?.primaryCtaText || "Get in Touch";
  const primaryCtaLink = config?.primaryCtaLink || "/contact";
  const secondaryCtaText =
    config?.secondaryCtaText || "Download Resume PDF";
  const secondaryCtaLink =
    config?.secondaryCtaLink || "/api/resume/download";
  const badges: OpportunityBadge[] =
    config?.badges && config.badges.length > 0
      ? config.badges
      : [
        {
          id: "b-1",
          label: "Full-Stack Development",
          icon: "users",
        },
        {
          id: "b-2",
          label: "Distributed Systems",
          icon: "database",
        },
        {
          id: "b-3",
          label: "AI Applications",
          icon: "lightning",
        },
      ];

  return (
    <section
      id="opportunities"
      aria-label="Open for Opportunities"
      className="relative w-full overflow-clip bg-zinc-50/70 dark:bg-[#080e18] text-zinc-900 dark:text-white transition-colors duration-200 py-10 sm:py-14 lg:py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-8 lg:gap-10 items-center">
              {/* ============================================================= */}
              {/* LEFT COLUMN: Eyebrow, Main Headline, Subtext, and CTA buttons */}
              {/* ============================================================= */}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 shrink-0"
                    aria-hidden="true"
                  >
                    <Briefcase className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />
                  </div>
                  <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300">
                    {eyebrow}
                  </span>
                </div>

                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.16]">
                  <span className="block">{titlePrimary}</span>
                  <span className="mt-1 inline-block rounded-md bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 leading-tight">
                    {titleAccent}
                  </span>
                </h2>

                <p className="mt-3.5 font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg font-normal">
                  {description}
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6">
                  <Link
                    href={primaryCtaLink}
                    className="group inline-flex items-center justify-center gap-2.5 h-11 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs sm:text-sm font-bold transition-colors active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" strokeWidth={1.75} />
                    <span>{primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={secondaryCtaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download verified resume PDF"
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white text-xs sm:text-sm font-bold transition-colors active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4 text-zinc-700 dark:text-zinc-300" strokeWidth={1.75} />
                    <span>{secondaryCtaText}</span>
                  </a>
                </div>
              </div>

              {/* ============================================================= */}
              {/* RIGHT COLUMN: Laptop & Dashed Arc + Staggered Pill Badges     */}
              {/* ============================================================= */}
              <div className="relative flex items-center justify-end min-h-[250px] sm:min-h-[270px]">
                {/* Desktop / Tablet Orbital Backdrop & Laptop Line Art */}
                <ScrollFloat
                  yRange={[12, -12]}
                  className="hidden sm:block absolute inset-y-0 right-0 w-full max-w-[460px]"
                >
                  <OpportunitiesLineArtBackdrop />
                </ScrollFloat>

                {/* Staggered Specialization Pill Badges */}
                <StaggerGroup
                  staggerDelay={0.07}
                  className="relative z-10 flex w-full sm:w-auto flex-col items-stretch sm:items-end gap-3.5 sm:pr-5"
                >
                  {badges.map((badge, idx) => {
                    const offsetClass =
                      idx === 0
                        ? "sm:-translate-x-4"
                        : idx === 1
                          ? "sm:translate-x-0"
                          : "sm:-translate-x-7";

                    return (
                      <StaggerItem key={badge.id || badge.label} className="w-full sm:w-auto">
                        <div
                          className={`flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 hover:-translate-y-0.5 px-4 py-2.5 sm:px-4.5 sm:py-3 transition-all duration-200 ${offsetClass}`}
                        >
                          <div
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900"
                            aria-hidden="true"
                          >
                            <BadgeIcon icon={badge.icon} />
                          </div>
                          <span className="font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white whitespace-nowrap">
                            {badge.label}
                          </span>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
