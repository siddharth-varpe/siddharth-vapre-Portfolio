import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Home,
  User,
  Briefcase,
  Code2,
  Layers,
  Trophy,
  Award,
  Mail,
  FileText,
  ArrowUpRight,
  ArrowRight,
  Zap,
  Users,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { BackToTopButton } from "./back-to-top-button";
import { Reveal } from "@/components/motion";
import { getPublishedFooterData } from "@/lib/server/db/repositories/content";

export async function PublicFooter() {
  const currentYear = new Date().getFullYear();
  const footerData = await getPublishedFooterData();
  const { config, derivedMetrics, brand, socialLinks } = footerData;

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "About", href: "/about", icon: User },
    { label: "Experience", href: "/experience", icon: Briefcase },
    { label: "Projects", href: "/projects", icon: Code2 },
    { label: "Skills", href: "/skills", icon: Layers },
  ];

  const quickLinks = [
    { label: "Achievements", href: "/achievements", icon: Trophy, isExternal: false },
    { label: "Certifications", href: "/certifications", icon: Award, isExternal: false },
    { label: "Contact", href: "/contact", icon: Mail, isExternal: false },
    { label: "Active Resume", href: "/api/resume/download", icon: FileText, isExternal: true },
  ];

  return (
    <footer className="w-full border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#091019] text-zinc-900 dark:text-white transition-colors">
      {/* ========================================================= */}
      {/* LAYER 1: MONOCHROME ARCHITECTURAL INFORMATION BAND        */}
      {/* ========================================================= */}
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-start">
          {/* ========================================================= */}
          {/* COLUMN 1: Brand Identity, Metrics & Direct Connect Card   */}
          {/* ========================================================= */}
          <Reveal className="lg:col-span-5 space-y-6" yOffset={14}>
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-md"
                aria-label="Siddharth Varpe Portfolio Home"
              >
                <span className="inline-flex items-center justify-center rounded-md bg-zinc-900 dark:bg-white px-2.5 py-0.5 font-sans text-lg sm:text-xl font-bold tracking-tight text-white dark:text-zinc-900 select-none">
                  SV.
                </span>
              </Link>

              <div>
                <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {brand.name}
                </h2>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mt-1">
                  {brand.title}
                </p>
              </div>

              <p className="font-sans text-xs sm:text-sm font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md pt-0.5">
                {brand.description}
              </p>
            </div>

            {/* Clean Hairline Summary Metrics */}
            {(config.metrics.showProjects ||
              config.metrics.showAwards ||
              config.metrics.showOpportunities) && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-zinc-200/80 dark:border-zinc-800/80 py-4 max-w-md">
                {config.metrics.showProjects && (
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                      aria-hidden="true"
                    >
                      <Zap className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 leading-tight">
                        {config.metrics.projectsLabel}
                      </span>
                      <span className="block font-sans text-sm font-bold text-zinc-900 dark:text-white leading-tight tabular-nums mt-0.5">
                        {derivedMetrics.projectsCount}
                      </span>
                    </div>
                  </div>
                )}

                {config.metrics.showAwards && (
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                      aria-hidden="true"
                    >
                      <Trophy className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 leading-tight">
                        {config.metrics.awardsLabel}
                      </span>
                      <span className="block font-sans text-sm font-bold text-zinc-900 dark:text-white leading-tight tabular-nums mt-0.5">
                        {derivedMetrics.awardsCount}
                      </span>
                    </div>
                  </div>
                )}

                {config.metrics.showOpportunities && (
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                      aria-hidden="true"
                    >
                      <Users className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 leading-tight">
                        {config.metrics.opportunitiesLabel}
                      </span>
                      <span className="block font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white leading-tight mt-0.5">
                        {derivedMetrics.opportunitiesStatus}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Direct Connect Card */}
            {config.connect.enabled && (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 sm:p-4 flex items-center justify-between gap-4 max-w-md">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Send className="w-3.5 h-3.5 text-zinc-900 dark:text-white shrink-0" strokeWidth={1.75} />
                    <h3 className="font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white truncate">
                      {config.connect.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs font-normal text-zinc-500 dark:text-zinc-400 leading-snug line-clamp-1 mt-0.5">
                    {config.connect.description}
                  </p>
                </div>
                <Link
                  href={config.connect.primaryButtonHref}
                  className="group inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 px-3.5 py-2 text-xs font-bold shrink-0 transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
                  aria-label="Contact Siddharth Varpe"
                >
                  <span>{config.connect.primaryButtonLabel || "Contact"}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            )}
          </Reveal>

          {/* ========================================================= */}
          {/* COLUMN 2: Navigation, Quick Links & Social Channels       */}
          {/* ========================================================= */}
          <Reveal
            delay={0.06}
            yOffset={14}
            className="lg:col-span-4 lg:border-l lg:border-zinc-200/80 dark:lg:border-zinc-800/80 lg:pl-8 xl:pl-10 space-y-7"
          >
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {/* NAVIGATION */}
              <div className="space-y-3">
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-900 dark:text-white">
                  Navigation
                </h3>
                <ul className="space-y-2 text-xs">
                  {navLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-2 py-0.5 font-sans text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-sm"
                        >
                          <Icon className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" strokeWidth={1.75} />
                          <span className="font-normal">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* QUICK LINKS */}
              <div className="space-y-3">
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-900 dark:text-white">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-xs">
                  {quickLinks.map((item) => {
                    const Icon = item.icon;
                    if (item.isExternal) {
                      return (
                        <li key={item.href}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 py-0.5 font-sans text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-sm"
                          >
                            <Icon className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" strokeWidth={1.75} />
                            <span className="font-normal">{item.label}</span>
                            <ArrowUpRight className="w-3 h-3 text-zinc-500 dark:text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-2 py-0.5 font-sans text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-sm"
                        >
                          <Icon className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" strokeWidth={1.75} />
                          <span className="font-normal">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Social / Connect Strip */}
            <div className="pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-3">
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-900 dark:text-white">
                Connect
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-sans text-xs font-bold text-zinc-900 dark:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-sans text-xs font-bold text-zinc-900 dark:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-sans text-xs font-bold text-zinc-900 dark:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
                  aria-label="Email Siddharth Varpe"
                >
                  <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* ========================================================= */}
          {/* COLUMN 3: Architectural Workspace Preview (Desktop)       */}
          {/* ========================================================= */}
          {config.artwork.enabled && config.artwork.desktopVisibility === "show" && (
            <Reveal delay={0.12} yOffset={14} className="hidden lg:flex lg:col-span-3 flex-col space-y-2.5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={config.artwork.desktopArtworkUrl}
                    alt="Developer workspace scene with laptop, coffee mug, and programming books"
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 1280px) 25vw, 320px"
                  />
                </div>
              </div>
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 px-1">
                Code • Create • Solve • Grow
              </p>
            </Reveal>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 2: FULL-BLEED MONOCHROME BOTTOM UTILITY BAR         */}
      {/* ========================================================= */}
      <div className="relative w-full bg-zinc-950 dark:bg-[#05080f] text-white border-t border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden">
        {/* Subtle Architectural Grid Accent */}
        <div
          className="absolute inset-0 pointer-events-none select-none opacity-15"
          aria-hidden="true"
        >
          <Image
            src="/images/footer/technical-waves.svg"
            alt=""
            fill
            className="object-cover object-center grayscale"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Monogram Badge + Copyright + Tagline + Architecture */}
          <div className="flex items-center gap-3 sm:gap-4 text-center md:text-left">
            <span className="inline-flex items-center justify-center rounded-md bg-white px-2 py-0.5 font-sans text-sm sm:text-base font-bold tracking-tight text-zinc-950 select-none">
              SV.
            </span>

            <div className="h-6 w-px bg-white/15 hidden sm:block" />

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 font-sans text-xs font-medium text-zinc-200">
                <span>© {currentYear} Siddharth Varpe</span>
              </div>
              <div className="font-sans text-[10px] font-bold tracking-[0.18em] text-zinc-400 uppercase">
                {config.bottomBar.tagline}
              </div>
              <div className="font-sans text-[9px] font-medium text-zinc-500 tracking-wider">
                ARCHITECTURE: NEXT.JS 15 • REACT 19 • POSTGRESQL • NEON
              </div>
            </div>
          </div>

          {/* Right: Utility Links & Back-To-Top Control */}
          <div className="flex items-center gap-5 text-xs font-sans font-normal text-zinc-400">
            <div className="flex items-center gap-3">
              <Link
                href="/admin/login"
                className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
              >
                {config.bottomBar.adminLinkText}
              </Link>

              {config.bottomBar.showPrivacy && (
                <>
                  <span className="text-zinc-600">|</span>
                  {config.bottomBar.privacyUrl ? (
                    <Link href={config.bottomBar.privacyUrl} className="hover:text-white transition-colors">
                      {config.bottomBar.privacyText}
                    </Link>
                  ) : (
                    <span className="text-zinc-500 cursor-default">{config.bottomBar.privacyText}</span>
                  )}
                </>
              )}

              {config.bottomBar.showTerms && (
                <>
                  <span className="text-zinc-600">|</span>
                  {config.bottomBar.termsUrl ? (
                    <Link href={config.bottomBar.termsUrl} className="hover:text-white transition-colors">
                      {config.bottomBar.termsText}
                    </Link>
                  ) : (
                    <span className="text-zinc-500 cursor-default">{config.bottomBar.termsText}</span>
                  )}
                </>
              )}
            </div>

            <div className="hidden sm:block">
              <BackToTopButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
