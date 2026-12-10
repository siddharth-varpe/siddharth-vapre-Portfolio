import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ExperienceDocument, ExperienceHighlight } from "@/types/models";
import { SemanticWorkIcon } from "./semantic-work-icon";
import { TechIcon } from "./tech-icons";
import { formatDateRange } from "@/lib/utils/date-format";
import { cn } from "@/lib/utils";
import { Reveal, ScrollFloat } from "@/components/motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

interface ProfessionalTrackSectionProps {
  track?: ExperienceDocument | null;
  className?: string;
  isEmbedPreview?: boolean;
}

/**
 * Highlights numerical metrics (e.g. 2,000–3,000+, ~90%, 10,000+, 65–75%) in bold monochrome text.
 */
function renderHighlightedText(text: string) {
  if (!text) return null;

  const pattern =
    /(?:~?\d{1,3}(?:,\d{3})*(?:–\d{1,3}(?:,\d{3})*)?\+?%?|\d+–\d+%(?:–\d+%)?|\d+–\d+\+?%?|~\d+%(?:–\d+%)?)/g;

  const tokens: Array<{ text: string; isMetric: boolean }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: text.substring(lastIndex, match.index), isMetric: false });
    }
    const hasDigits = /\d/.test(match[0]);
    tokens.push({ text: match[0], isMetric: hasDigits });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    tokens.push({ text: text.substring(lastIndex), isMetric: false });
  }

  return (
    <span>
      {tokens.map((token, i) =>
        token.isMetric ? (
          <strong key={i} className="font-bold text-zinc-900 dark:text-white">
            {token.text}
          </strong>
        ) : (
          <span key={i}>{token.text}</span>
        )
      )}
    </span>
  );
}

function TrackDotGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn("hidden md:grid grid-cols-6 gap-2 pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="h-1 w-1 rounded-full bg-zinc-900 dark:bg-zinc-300"
        />
      ))}
    </div>
  );
}

export function ProfessionalTrackSection({
  track,
  className = "",
  isEmbedPreview = false,
}: ProfessionalTrackSectionProps) {
  if (!track) return null;

  const { rangeText } = formatDateRange(track.startDate, track.endDate, track.current);

  const highlights: ExperienceHighlight[] =
    track.highlights && track.highlights.length > 0
      ? track.highlights.filter((h) => h.enabled !== false).sort((a, b) => a.order - b.order)
      : (track.responsibilities || []).map((resp, idx) => ({
        id: `synth-${idx}`,
        title:
          idx === 0
            ? "Built & Deployed Full-Stack CRM"
            : "Scalable Inventory Management Platform",
        description: resp,
        type: idx === 0 ? "crm" : "inventory",
        order: idx,
        enabled: true,
      }));

  const technologies = track.technologies || [];
  const workModeDisplay =
    track.workMode === "On-site" ? "On-Site" : track.workMode;

  const cardBody = (
    <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1px_1fr] xl:grid-cols-[310px_1px_1fr] gap-6 lg:gap-9 items-start">
        {/* ================================================================= */}
        {/* LEFT COLUMN: Employment Badge, Role, Company, Logo, Metadata      */}
        {/* ================================================================= */}
        <div className="flex flex-col items-start text-left">
          {/* Employment Type Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span>{(track.employmentType || "Internship").toUpperCase()}</span>
          </div>

          {/* Role Title & Company Name */}
          <h3 className="font-sans text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-white leading-snug">
            {track.role}
          </h3>
          <p className="mt-1 mb-5 font-sans text-sm sm:text-base font-normal text-zinc-600 dark:text-zinc-400">
            {track.company}
          </p>

          {/* Company Logo Box */}
          <div className="mb-6 inline-flex items-center justify-center rounded-2xl border border-zinc-200/80 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-800/70 px-6 py-4">
            {track.companyLogoUrl ? (
              <Image
                src={track.companyLogoUrl}
                alt={`${track.company} logo`}
                width={150}
                height={48}
                className="max-h-11 w-auto object-contain"
              />
            ) : (
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-200">
                <Briefcase className="h-5 w-5" />
                <span className="text-xs font-bold">{track.company}</span>
              </div>
            )}
          </div>

          {/* Metadata Stack */}
          <div className="flex flex-col gap-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
              <span>{rangeText}</span>
            </div>

            {track.location && (
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span>{track.location}</span>
              </div>
            )}

            {workModeDisplay && (
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-3 py-0.5 text-xs font-normal text-zinc-700 dark:text-zinc-300">
                  {workModeDisplay}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Vertical / Horizontal Divider */}
        <div
          className="h-[1px] w-full lg:h-full lg:w-[1px] bg-zinc-200 dark:bg-zinc-800"
          aria-hidden="true"
        />

        {/* ================================================================= */}
        {/* RIGHT COLUMN: Overview, Key Contributions, Technologies           */}
        {/* ================================================================= */}
        <div className="flex flex-col gap-6 min-w-0">
          {/* Overview */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-3.5 w-[3px] rounded-full bg-zinc-900 dark:bg-white" aria-hidden="true" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300">
                OVERVIEW
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 font-normal">
              {track.description}
            </p>
          </div>

          {/* Key Contributions */}
          {highlights.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-3.5 w-[3px] rounded-full bg-zinc-900 dark:bg-white" aria-hidden="true" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300">
                  KEY CONTRIBUTIONS
                </span>
              </div>

              <div className="space-y-4">
                {highlights.map((hl) => (
                  <div key={hl.id} className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                      <SemanticWorkIcon type={hl.type} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-sans text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug">
                        {hl.title}
                      </h4>
                      <p className="mt-0.5 font-sans text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 font-normal">
                        {renderHighlightedText(hl.description)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          {technologies.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-3.5 w-[3px] rounded-full bg-zinc-900 dark:bg-white" aria-hidden="true" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300">
                  TECHNOLOGIES
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-1.5 text-xs font-normal text-zinc-800 dark:text-zinc-200 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <TechIcon name={tech} className="h-4 w-4 shrink-0" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (isEmbedPreview) {
    return (
      <section aria-label="Professional Track Record" className={cn("w-full", className)}>
        {cardBody}
      </section>
    );
  }

  return (
    <section
      id="experience"
      aria-label="Professional Track Record"
      className={cn(
        "relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200 py-10 sm:py-14 lg:py-16",
        className
      )}
    >
      {/* Subtle architectural corner shapes & dot grids with light scroll float */}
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
        yRange={[18, -18]}
        className="pointer-events-none select-none absolute -right-24 -bottom-24 h-72 w-[420px] z-0"
      >
        <div
          className="h-full w-full rounded-[140px] -rotate-12 bg-zinc-100/70 dark:bg-zinc-900/40"
          aria-hidden="true"
        />
      </ScrollFloat>
      <ScrollFloat yRange={[12, -12]} className="absolute right-6 xl:right-12 top-6 z-0">
        <TrackDotGrid />
      </ScrollFloat>
      <ScrollFloat yRange={[-12, 12]} className="absolute left-6 xl:left-12 bottom-6 z-0">
        <TrackDotGrid />
      </ScrollFloat>

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <Reveal yOffset={14}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="w-6 h-[2px] bg-zinc-900 dark:bg-white inline-block shrink-0"
                  aria-hidden="true"
                />
                <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300">
                  EXPERIENCE
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
                Professional{" "}
                <span className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-2.5 py-0.5 leading-none">
                  Experience
                </span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-normal">
                A record of the work, systems and outcomes behind my engineering journey.
              </p>
            </div>

            <div className="hidden md:block shrink-0 pb-1">
              <Link
                href={track.ctaUrl || "/experience"}
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-4 py-2 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white transition-colors active:scale-[0.98]"
              >
                <span>{track.ctaLabel || "Full Timeline"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Main 2-Column Track Record Card */}
        <Reveal delay={0.06} yOffset={16}>
          {cardBody}
        </Reveal>
      </div>
    </section>
  );
}
