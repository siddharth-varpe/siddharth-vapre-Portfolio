import * as React from "react";
import Link from "next/link";
import {
  Award,
  Medal,
  Trophy,
  ShieldCheck,
  Sparkles,
  Calendar,
  ArrowRight,
} from "lucide-react";
import type {
  CertificationDocument,
  DistinctionsSectionConfig,
  DistinctionMetrics,
} from "@/types/models";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion";

interface VerifiedDistinctionsSectionProps {
  config: DistinctionsSectionConfig;
  certifications: CertificationDocument[];
  metrics: DistinctionMetrics;
}

/**
 * Monochrome icon selector matching approved section icon settings.
 */
function SectionIconBadge({ icon }: { icon: DistinctionsSectionConfig["sectionIcon"] }) {
  switch (icon) {
    case "medal":
      return <Medal className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />;
    case "badge":
      return <ShieldCheck className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />;
    case "star":
      return <Sparkles className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />;
    case "award":
      return <Award className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />;
    case "trophy":
    default:
      return <Trophy className="w-4.5 h-4.5 text-zinc-900 dark:text-white" strokeWidth={1.75} />;
  }
}

/**
 * Monochrome icon badge for each distinction or certification card.
 */
function CredentialBadge({ cert }: { cert: CertificationDocument }) {
  const isAward = cert.credentialType === "award" || Boolean(cert.rank);

  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
      aria-hidden="true"
    >
      {isAward ? (
        <Trophy className="w-5 h-5" strokeWidth={1.75} />
      ) : (
        <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
      )}
    </div>
  );
}

/**
 * Format dynamic year from date string (e.g. "2025-03" -> "2025").
 */
function extractYear(dateStr?: string): string {
  if (!dateStr) return "2025";
  const match = dateStr.match(/\b\d{4}\b/);
  return match ? match[0] : dateStr;
}

/**
 * Public Verified Distinctions Section Component.
 * Monochrome architectural layout matching the portfolio design system:
 * - Full-bleed section wrapper enclosing a clean bordered card container.
 * - Left column: Squircle icon badge + eyebrow, inverted heading, description, and 3 equal metric tiles.
 * - Right column: Latest 2 published credential/distinction cards + bottom-right link CTA.
 */
export function VerifiedDistinctionsSection({
  config,
  certifications,
  metrics,
}: VerifiedDistinctionsSectionProps) {
  if (!config.enabled) return null;

  const homeCards = certifications.slice(0, 2);

  const metricsConfig = config.metrics || {
    ranksLabel: "University Ranks",
    ranksSubtext: "Prompt Engineering",
    certificationsLabel: "Certifications",
    certificationsSubtext: "NxtWave & More",
    verifiedLabel: "Verified",
    verifiedSubtext: "Authentic Credentials",
  };
  const ctaConfig = config.cta || {
    enabled: true,
    text: "View Honors & Certifications",
    destination: "/certifications",
  };

  const eyebrowText =
    !config.eyebrow || config.eyebrow.toUpperCase() === "VERIFIED DISTINCTIONS"
      ? "ACHIEVEMENTS"
      : config.eyebrow;

  const descriptionText =
    !config.description || config.description.includes("1st & 2nd Rank University Awards")
      ? "University awards and professional certifications that recognize my skills and work."
      : config.description;

  const metricCards = [
    {
      id: "ranks",
      icon: Trophy,
      value: `${metrics.ranksCount}`,
      label: metricsConfig.ranksLabel,
      subtext: metricsConfig.ranksSubtext,
    },
    {
      id: "certifications",
      icon: Award,
      value: `${metrics.certificationsCount}+`,
      label: metricsConfig.certificationsLabel,
      subtext: metricsConfig.certificationsSubtext,
    },
    {
      id: "verified",
      icon: ShieldCheck,
      value: `${metrics.verifiedPercentage}%`,
      label: metricsConfig.verifiedLabel,
      subtext: metricsConfig.verifiedSubtext,
    },
  ];

  return (
    <section
      id="distinctions"
      aria-label="Verified Distinctions"
      className="relative w-full overflow-clip border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors duration-200 py-10 sm:py-14 lg:py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <Reveal>
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_1px_0.94fr] gap-7 lg:gap-8 items-center">
              {/* ============================================================= */}
              {/* LEFT COLUMN: Header, Heading, Description, 3 Equal Metrics    */}
              {/* ============================================================= */}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 shrink-0"
                    aria-hidden="true"
                  >
                    <SectionIconBadge icon={config.sectionIcon} />
                  </div>
                  <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300">
                    {eyebrowText}
                  </span>
                </div>

                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
                  <span>{config.titlePrimary || "Verified"}</span>{" "}
                  <span className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-0.5 rounded-md leading-tight">
                    {config.titleAccent || "Distinctions"}
                  </span>
                </h2>

                <p className="mt-3 font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg font-normal">
                  {descriptionText}
                </p>

                {/* 3 Evenly Sized Metric Cards */}
                <StaggerGroup
                  staggerDelay={0.07}
                  className="grid grid-cols-1 sm:grid-cols-3 auto-rows-fr gap-2.5 sm:gap-3 mt-6 sm:mt-7"
                >
                  {metricCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem key={item.id} className="h-full">
                        <div className="flex h-full items-center gap-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 px-3 py-3.5 transition-all duration-200">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                            aria-hidden="true"
                          >
                            <Icon className="w-4 h-4" strokeWidth={1.75} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="font-sans text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-none tabular-nums">
                              {item.value}
                            </div>
                            <div className="font-sans text-[11px] sm:text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-snug mt-1">
                              {item.label}
                            </div>
                            <div className="font-sans text-[10px] font-normal text-zinc-500 dark:text-zinc-400 leading-tight tracking-tight mt-0.5">
                              {item.subtext}
                            </div>
                          </div>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </div>

              {/* Subtle Vertical Divider */}
              <div
                className="hidden lg:block w-[1px] self-stretch bg-zinc-200/80 dark:bg-zinc-800"
                aria-hidden="true"
              />

              {/* ============================================================= */}
              {/* RIGHT COLUMN: Latest 2 Credential Cards & Bottom-Right CTA     */}
              {/* ============================================================= */}
              <div className="min-w-0 space-y-3.5">
                {homeCards.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                    No verified distinctions published yet.
                  </div>
                ) : (
                  <StaggerGroup staggerDelay={0.08} className="space-y-3.5">
                    {homeCards.map((cert, idx) => {
                      const year = extractYear(cert.issueDate || cert.date);
                      const tags =
                        cert.tags && cert.tags.length > 0 ? cert.tags.slice(0, 3) : [cert.issuer];

                      return (
                        <StaggerItem key={cert.id || cert.name + idx}>
                          <div className="flex items-center justify-between gap-3.5 sm:gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 px-4 sm:px-5 py-3.5 sm:py-4 transition-all duration-200">
                            <CredentialBadge cert={cert} />

                            <div className="min-w-0 flex-1">
                              <h3 className="font-sans text-sm sm:text-[15px] font-bold text-zinc-900 dark:text-white leading-snug line-clamp-1">
                                {cert.title || cert.name}
                              </h3>

                              <div className="font-sans text-xs sm:text-[13px] font-normal text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                                {cert.credentialType === "award"
                                  ? cert.issuer.includes("University")
                                    ? "University Award"
                                    : "Competition Award"
                                  : cert.issuer}
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                                {tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-2.5 py-0.5 font-sans text-[11px] font-normal text-zinc-700 dark:text-zinc-300"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="shrink-0 flex flex-col items-center justify-center border-l border-zinc-200/80 dark:border-zinc-800 pl-3.5 sm:pl-4 min-w-[54px]">
                              <Calendar
                                className="w-4 h-4 text-zinc-700 dark:text-zinc-300"
                                strokeWidth={1.75}
                              />
                              <span className="font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white mt-1 tabular-nums">
                                {year}
                              </span>
                            </div>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGroup>
                )}

                {ctaConfig.enabled && (
                  <div className="flex justify-end pt-2">
                    <Link
                      href={ctaConfig.destination}
                      className="group inline-flex items-center gap-2 font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 rounded-sm"
                    >
                      <span>{ctaConfig.text}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
