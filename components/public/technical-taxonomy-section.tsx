import * as React from "react";
import Link from "next/link";
import { ArrowRight, Code, Terminal, Cpu, Layers, Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, ScrollFloat, StaggerGroup, StaggerItem } from "@/components/motion";
import type { TechnicalTaxonomyConfig } from "@/types/models";

interface TechnicalTaxonomySectionProps {
  config?: TechnicalTaxonomyConfig | null;
  className?: string;
}

/**
 * Brand vector icons for each featured technology card.
 */
function TaxonomySkillIcon({ icon }: { icon: string }) {
  const norm = (icon || "").toLowerCase();

  // React.js
  if (norm.includes("react")) {
    return (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-6 h-6" fill="currentColor" aria-hidden="true">
        <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
        <g stroke="#00d8ff" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // Next.js
  if (norm.includes("next")) {
    return (
      <svg viewBox="0 0 180 180" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="90" fill="#000000" />
        <path
          d="M149.508 157.438L69.147 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z"
          fill="white"
        />
        <rect x="115" y="54" width="12" height="72" fill="white" />
      </svg>
    );
  }

  // Node.js
  if (norm.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 2L3 7.2V16.8L12 22L21 16.8V7.2L12 2Z"
          className="fill-blue-600/15 stroke-blue-600"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 6L7.5 8.6V13.8L12 16.4L16.5 13.8V8.6L12 6Z"
          className="stroke-blue-600"
          strokeWidth="1.2"
        />
        <circle cx="12" cy="11.2" r="1.5" className="fill-blue-600" />
      </svg>
    );
  }

  // Python
  if (norm.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <path
          d="M11.922 2C6.945 2 7.247 4.156 7.247 4.156L7.253 6.39H12.03V7.125H5.163S2 6.766 2 11.916C2 17.066 4.757 16.828 4.757 16.828H6.4V14.536C6.4 11.936 8.528 11.986 8.528 11.986H13.25V11.238H7.228C7.228 11.238 7.228 8.653 9.775 8.653C12.321 8.653 14.569 8.653 14.569 8.653S16.719 8.795 16.719 6.425C16.719 4.055 16.899 2 11.922 2ZM9.434 3.518C9.972 3.518 10.41 3.956 10.41 4.494C10.41 5.032 9.972 5.47 9.434 5.47C8.896 5.47 8.458 5.032 8.458 4.494C8.458 3.956 8.896 3.518 9.434 3.518Z"
          fill="#387EB8"
        />
        <path
          d="M12.078 22C17.055 22 16.753 19.844 16.753 19.844L16.747 17.61H11.97V16.875H18.837S22 17.234 22 12.084C22 6.934 19.243 7.172 19.243 7.172H17.6V9.464C17.6 12.064 15.472 12.014 15.472 12.014H10.75V12.762H16.772C16.772 12.762 16.772 15.347 14.225 15.347C11.679 15.347 9.431 15.347 9.431 15.347S7.281 15.205 7.281 17.575C7.281 19.945 7.101 22 12.078 22ZM14.566 20.482C14.028 20.482 13.59 20.044 13.59 19.506C13.59 18.968 14.028 18.53 14.566 18.53C15.104 18.53 15.542 18.968 15.542 19.506C15.542 20.044 15.104 20.482 14.566 20.482Z"
          fill="#FFE052"
        />
      </svg>
    );
  }

  // PostgreSQL
  if (norm.includes("postgres")) {
    return (
      <svg viewBox="2 2 20 20" className="w-6 h-6" fill="#336791" aria-hidden="true">
        <path d="M18.835 14.218c-.147-.07-.377-.147-.643-.223-.059-.728-.276-1.74-.82-2.732.964-.176 1.763-.646 1.944-1.503.228-1.077-.665-2.074-1.79-2.316a3.784 3.784 0 0 0-.82-.089c-.588 0-1.127.176-1.558.469-.472-.61-1.126-1.078-1.898-1.31-.059-.516-.27-1.144-.674-1.74C11.758 3.52 10.378 3 8.878 3 7.009 3 5.48 3.824 4.887 5.253c-.352.846-.358 1.967-.018 3.327-.899.418-1.488 1.258-1.488 2.302 0 1.487 1.18 2.701 2.65 2.707.123 1.345.59 2.502 1.332 3.35.986 1.127 2.348 1.737 3.939 1.761h.065c.57 0 1.139-.082 1.69-.247 1.545.968 3.42 1.549 5.378 1.549.336 0 .668-.018 1-.053 1.62-.176 2.87-1.192 3.197-2.61a2.822 2.822 0 0 0-.295-1.996c-.22-.387-.506-.723-.846-.994l.346-.131zm-6.732-8.32c.316.463.486.963.533 1.397-.57-.047-1.184.035-1.79.252-.152-.698-.316-1.25-.492-1.637.586-.024 1.23.018 1.749-.012zm-3.225.012c.164.364.316.892.457 1.543-.728.328-1.397.839-1.926 1.502a12.82 12.82 0 0 1-.035-2.22c.328-.487.892-.825 1.504-.825zm-2.822 2.793a5.535 5.535 0 0 1 1.725-.334c.053.487.147 1.01.294 1.55-.429.416-.763.927-.998 1.502-.457-.68-.82-1.602-1.021-2.718zm.13 4.249c.287-.557.697-1.033 1.196-1.41.246.687.587 1.344 1.021 1.937-.898.399-1.685.129-2.217-.527zm4.185 5.275c-1.297-.024-2.394-.522-3.175-1.444-.61-.722-.998-1.69-1.127-2.823.546.182 1.157.194 1.785.006.51-.153.974-.423 1.373-.787.423.44.922.78 1.485.992.346.757.787 1.403 1.309 1.908-.522.094-1.08.148-1.65.148zm5.578-.458c-1.62-.03-3.15-.558-4.384-1.45.675-.78 1.174-1.784 1.415-2.923.364.07.74.106 1.127.106 1.303 0 2.502-.423 3.475-1.139.053.763.293 1.837.915 2.87-1.121 1.584-1.872 2.536-2.548 2.536z" />
      </svg>
    );
  }

  // FastAPI
  if (norm.includes("fastapi")) {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#0284C7" />
        <path d="M12.8 4L6.5 13.5H12L11.2 20L17.5 10.5H12L12.8 4Z" fill="#ffffff" />
      </svg>
    );
  }

  // WebSockets
  if (norm.includes("websocket") || norm.includes("socket")) {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 4C7.58 4 4 7.58 4 12c0 2.21.9 4.21 2.34 5.66l1.42-1.42C6.67 15.15 6 13.66 6 12c0-3.31 2.69-6 6-6c1.66 0 3.15.67 4.24 1.76l1.42-1.42C16.21 4.9 14.21 4 12 4z"
          fill="#2563EB"
        />
        <path
          d="M12 20c4.42 0 8-3.58 8-8c0-2.21-.9-4.21-2.34-5.66l-1.42 1.42C17.33 8.85 18 10.34 18 12c0 3.31-2.69 6-6 6c-1.66 0-3.15-.67-4.24-1.76l-1.42 1.42C7.79 19.1 9.79 20 12 20z"
          fill="#2563EB"
        />
        <circle cx="12" cy="12" r="2.5" fill="#1D4ED8" />
      </svg>
    );
  }

  // Git
  if (norm.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="12" cy="7.5" r="1.3" fill="white" />
        <circle cx="8" cy="12" r="1.3" fill="white" />
        <circle cx="12" cy="16.5" r="1.3" fill="white" />
        <line x1="8" y1="12" x2="12" y2="16.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="12" y1="7.5" x2="12" y2="16.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // TypeScript
  if (norm.includes("typescript") || norm === "ts") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#3178c6" />
        <path d="M12.5 10H7.5V12H9V18H11V12H12.5V10Z" fill="white" />
        <path
          d="M14 15.5C14.5 16.5 15.5 16.8 16.5 16.5C17.5 16.2 17.5 15.2 17.2 14.8C16.8 14.2 15.2 13.8 14.5 13.2C13.5 12.4 13.7 11 14.5 10.4C15.5 9.6 17 9.8 17.8 10.5L16.6 11.7C16.2 11.3 15.5 11.1 14.9 11.4C14.4 11.6 14.4 12.3 14.8 12.6C15.4 13.1 17 13.4 17.8 14.2C18.6 15 18.5 16.6 17.2 17.5C16 18.3 14.2 18 13 16.8L14 15.5Z"
          fill="white"
        />
      </svg>
    );
  }

  return <Layers className="w-5 h-5 text-zinc-800 dark:text-zinc-200" aria-hidden="true" />;
}

function SectionMark({ iconName }: { iconName?: string }) {
  const norm = (iconName || "code").toLowerCase();

  return (
    <div
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-sans text-sm font-bold text-zinc-900 dark:text-white select-none"
      aria-hidden="true"
    >
      {norm === "code" || norm === "< / >" || norm === "</>" ? (
        <span>&lt;/&gt;</span>
      ) : norm === "terminal" ? (
        <Terminal className="w-4 h-4" />
      ) : norm === "cpu" ? (
        <Cpu className="w-4 h-4" />
      ) : norm === "database" ? (
        <Database className="w-4 h-4" />
      ) : (
        <Code className="w-4 h-4" />
      )}
    </div>
  );
}

function SkillsDotGrid({ className }: { className?: string }) {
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
 * Home Skills Section
 * Monochrome editorial 4-column technology showcase matching the design system.
 */
export function TechnicalTaxonomySection({
  config,
  className,
}: TechnicalTaxonomySectionProps) {
  if (!config || config.enabled === false) {
    return null;
  }

  const skills = (config.skills || [])
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  if (skills.length === 0) {
    return null;
  }

  const eyebrowText =
    !config.eyebrow || config.eyebrow.toUpperCase() === "TECHNICAL TAXONOMY"
      ? "SKILLS"
      : config.eyebrow;

  const isLegacyTitle =
    (config.titlePrimary || "").toLowerCase() === "technical" &&
    (config.titleAccent || "").toLowerCase() === "taxonomy";

  const titlePrimary = isLegacyTitle ? "Technologies I" : config.titlePrimary || "Technologies I";
  const titleAccent = isLegacyTitle ? "Work With" : config.titleAccent || "Work With";

  return (
    <section
      id="skills"
      aria-label="Technologies I Work With"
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
        <SkillsDotGrid />
      </ScrollFloat>
      <ScrollFloat yRange={[-12, 12]} className="absolute left-6 xl:left-12 bottom-6 z-0">
        <SkillsDotGrid />
      </ScrollFloat>

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <Reveal yOffset={14}>
          <div className="max-w-2xl mb-7 sm:mb-9">
            <div className="mb-4 flex items-center gap-3">
              <SectionMark iconName={config.sectionIcon} />
              <span className="h-[1px] w-7 bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
              <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300">
                {eyebrowText}
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.12] mb-2.5 sm:mb-3">
              <span>{titlePrimary}</span>{" "}
              <span className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 leading-none">
                {titleAccent}
              </span>
            </h2>

            <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal max-w-2xl">
              {config.description ||
                "Tools and technologies I use to build websites, applications and AI-powered solutions."}
            </p>
          </div>
        </Reveal>

        {/* 4-Column Desktop / 2-Column Mobile Skill Cards Grid */}
        <StaggerGroup
          staggerDelay={0.045}
          className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 sm:gap-4 mb-7 sm:mb-9"
        >
          {skills.map((skill) => {
            const cardContent = (
              <div className="group flex h-full items-center gap-3 sm:gap-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 px-3.5 sm:px-4 py-3 sm:py-3.5 transition-all duration-200">
                <div
                  className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2"
                  aria-hidden="true"
                >
                  <TaxonomySkillIcon icon={skill.icon || skill.name} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-sans text-xs sm:text-sm lg:text-base font-bold text-zinc-900 dark:text-white tracking-tight truncate">
                    {skill.name}
                  </div>
                  <div className="mt-0.5 font-sans text-[10px] sm:text-xs font-normal text-zinc-500 dark:text-zinc-400 truncate">
                    {skill.category}
                  </div>
                </div>
              </div>
            );

            if (skill.link) {
              return (
                <StaggerItem key={skill.id} className="h-full">
                  <Link
                    href={skill.link}
                    aria-label={skill.ariaLabel || `${skill.name} - ${skill.category}`}
                    className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 rounded-2xl"
                  >
                    {cardContent}
                  </Link>
                </StaggerItem>
              );
            }

            return (
              <StaggerItem key={skill.id} className="h-full">
                <div
                  tabIndex={0}
                  className="h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 rounded-2xl"
                >
                  {cardContent}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Bottom Primary CTA Pill */}
        {config.cta && config.cta.enabled !== false && (
          <Reveal delay={0.1} yOffset={10}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center">
              <Link
                href={config.cta.destination || "/skills"}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 px-6 py-3 text-xs sm:text-sm font-bold text-white dark:text-zinc-900 transition-colors active:scale-[0.98]"
              >
                <span>{config.cta.text || "Explore All Skills"}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
