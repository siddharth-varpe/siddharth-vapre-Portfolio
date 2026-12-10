import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Briefcase,
  Trophy,
  Award,
  FileText,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, ScrollFloat, StaggerGroup, StaggerItem, HoverCard } from "@/components/motion";
import type {
  FeaturedSectionConfig,
  FeaturedItem,
  FeaturedItemType,
} from "@/types/models";

interface FeaturedHighlightsSectionProps {
  config?: FeaturedSectionConfig | null;
  className?: string;
}

function getBadgeIcon(iconName?: string, type?: FeaturedItemType) {
  const icon = (iconName || "").toLowerCase();
  if (icon === "code" || (!iconName && type === "project")) return Code2;
  if (icon === "briefcase" || (!iconName && type === "experience")) return Briefcase;
  if (icon === "trophy" || (!iconName && type === "achievement")) return Trophy;
  if (icon === "award" || icon === "certificate" || (!iconName && type === "certification")) return Award;
  if (icon === "file" || icon === "document") return FileText;
  return Sparkles;
}

function FeaturedDotGrid({ className }: { className?: string }) {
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

/**
 * Public Featured Highlights Section
 * Renders compact 2x2 tiles matching editorial monochrome inspiration layout.
 */
export function FeaturedHighlightsSection({
  config,
  className,
}: FeaturedHighlightsSectionProps) {
  if (!config || config.enabled === false) {
    return null;
  }

  const items = (config.items || [])
    .filter((item) => item.enabled)
    .sort((a, b) => a.order - b.order)
    .slice(0, 4);

  if (items.length === 0) {
    return null;
  }

  const titleWords = (config.title || "Selected Work & Recognition").trim().split(/\s+/);
  const leadingTitle = titleWords.slice(0, -1).join(" ");
  const accentWord = titleWords[titleWords.length - 1];

  return (
    <section
      id="featured"
      aria-label="Featured Highlights"
      className={cn(
        "relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#080e18] text-zinc-900 dark:text-white transition-colors duration-200 py-10 sm:py-14 lg:py-16",
        className
      )}
    >
      {/* Subtle architectural corner shapes & dot grids with light scroll float */}
      <ScrollFloat
        yRange={[-16, 16]}
        className="pointer-events-none select-none absolute -left-24 -top-24 h-64 w-64 z-0"
      >
        <div
          className="h-full w-full rounded-full bg-zinc-200/60 dark:bg-zinc-900/45"
          aria-hidden="true"
        />
      </ScrollFloat>
      <ScrollFloat
        yRange={[18, -18]}
        className="pointer-events-none select-none absolute -right-24 -bottom-24 h-72 w-[420px] z-0"
      >
        <div
          className="h-full w-full rounded-[140px] -rotate-12 bg-zinc-200/60 dark:bg-zinc-900/45"
          aria-hidden="true"
        />
      </ScrollFloat>
      <ScrollFloat yRange={[12, -12]} className="absolute right-6 xl:right-12 top-6 z-0">
        <FeaturedDotGrid />
      </ScrollFloat>
      <ScrollFloat yRange={[-12, 12]} className="absolute left-6 xl:left-12 bottom-6 z-0">
        <FeaturedDotGrid />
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
                  {config.eyebrow || "FEATURED"}
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
                {leadingTitle ? `${leadingTitle} ` : null}
                {accentWord && (
                  <span className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-2.5 py-0.5 leading-none">
                    {accentWord}
                  </span>
                )}
              </h2>

              {config.description && (
                <p className="mt-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-normal">
                  {config.description}
                </p>
              )}
            </div>

            {config.ctaLink && (
              <div className="hidden md:block shrink-0 pb-1">
                <Link
                  href={config.ctaLink}
                  className="group inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-4 py-2 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white transition-colors active:scale-[0.98]"
                >
                  <span>{config.ctaText || "View All Featured"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            )}
          </div>
        </Reveal>

        {/* 2x2 Compact Tiles Grid */}
        <StaggerGroup
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-5 auto-rows-fr"
        >
          {items.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <HoverCard className="h-full">
                <FeaturedCard item={item} />
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Mobile Bottom View All CTA */}
        {config.ctaLink && (
          <div className="mt-5 block md:hidden w-full">
            <Link
              href={config.ctaLink}
              className="group flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 py-2.5 px-4 text-xs font-bold text-zinc-900 dark:text-white transition-colors"
            >
              <span>{config.ctaText || "View All Featured"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Compact horizontal Featured Tile matching the inspiration dimensions and density.
 */
function FeaturedCard({ item }: { item: FeaturedItem }) {
  const BadgeIcon = getBadgeIcon(item.badge?.icon, item.type);
  const tags = item.tags || [];
  const visibleTags = tags.slice(0, 3);
  const hiddenCount = Math.max(0, tags.length - 3);
  const targetHref = item.primaryCta?.link || "/projects";

  return (
    <Link
      href={targetHref}
      className="group relative flex h-full items-center justify-between gap-3 sm:gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 p-4 sm:p-5 transition-colors"
    >
      {/* Left Column: Badge -> Title & Subtitle/Metadata -> 3 Compact Pills */}
      <div className="flex-1 min-w-0 flex flex-col items-start justify-between gap-2.5 sm:gap-3">
        {item.badge?.visible !== false && (
          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            <BadgeIcon className="h-3 w-3 shrink-0" />
            <span>{item.badge.text}</span>
          </div>
        )}

        <div className="w-full min-w-0">
          <h3 className="font-sans text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-white leading-snug truncate">
            {item.title}
          </h3>

          {item.type === "experience" && item.metadata?.duration ? (
            <div className="mt-1 flex items-center gap-2 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {item.subtitle && (
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 shrink-0 text-zinc-400" />
                  <span className="truncate">{item.subtitle}</span>
                </span>
              )}
              <span className="text-zinc-300 dark:text-zinc-700 shrink-0">|</span>
              <span className="inline-flex items-center gap-1 shrink-0">
                <Calendar className="h-3 w-3 shrink-0 text-zinc-400" />
                <span>{item.metadata.duration}</span>
              </span>
            </div>
          ) : (
            item.subtitle && (
              <p className="mt-1 font-sans text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal truncate">
                {item.subtitle}
              </p>
            )
          )}
        </div>

        {visibleTags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-0.5 text-[11px] font-normal text-zinc-700 dark:text-zinc-300 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                +{hiddenCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Right Column: Compact Thumbnail + Top-Right Circular Action Arrow */}
      {item.image?.visible !== false && item.image?.url && (
        <div className="relative shrink-0 w-[38%] sm:w-[40%] max-w-[215px]">
          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
            <Image
              src={item.image.url}
              alt={item.image.alt || item.title}
              fill
              sizes="(max-width: 768px) 40vw, 220px"
              className={cn(
                "transition-transform duration-300 group-hover:scale-[1.03]",
                item.type === "certification" || item.image.position === "contain"
                  ? "object-contain p-1.5 bg-white"
                  : item.type === "experience"
                    ? "object-cover object-top"
                    : "object-cover object-center"
              )}
            />
          </div>

          <span
            className="absolute -top-2 -right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      )}
    </Link>
  );
}
