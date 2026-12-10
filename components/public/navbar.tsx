"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useSafeReducedMotion } from "@/components/motion";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/public/theme-toggle";
import { PUBLIC_NAV_ITEMS } from "./constants";

/**
 * Geometric S brand monogram matching the architectural header design.
 */
function BrandMonogram({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17.2 5L9.4 13.6L14.3 15.8L22.6 8.4L17.2 5Z"
        fill="currentColor"
      />
      <path
        d="M14.8 27L22.6 18.4L17.7 16.2L9.4 23.6L14.8 27Z"
        fill="currentColor"
      />
      <path
        d="M11.6 14.6L20.4 17.4L18.1 19.6L9.8 16.8L11.6 14.6Z"
        fill="currentColor"
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Global Public Navigation Header.
 * Monochrome architectural bar with stylized S monogram, title lockup,
 * animated pill active state, theme switcher, Resume pill CTA, and mobile drawer.
 */
export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const shouldReduceMotion = useSafeReducedMotion();

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    if (mobileMenuOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalTouchAction = document.body.style.touchAction;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.style.touchAction = "none";
      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.touchAction = originalTouchAction;
      };
    }
  }, [mobileMenuOpen]);

  const isItemActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-[#091019]/95 backdrop-blur-md transition-colors h-16 flex items-center pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Brand Lockup (Left) */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-md shrink-0"
          aria-label="Siddharth Varpe Portfolio Home"
        >
          <BrandMonogram className="w-7 h-7 text-zinc-900 dark:text-white transition-transform duration-200 group-hover:scale-105" />
          <span
            className="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800 shrink-0"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="font-sans text-sm sm:text-[15px] font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Siddharth Varpe
            </span>
            <span className="font-sans text-[11px] sm:text-xs font-normal text-zinc-500 dark:text-zinc-400 leading-tight">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Right Group: Navigation Links + Divider + Theme Toggle + Resume Pill + Mobile Trigger */}
        <div className="ml-auto flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Desktop Navigation Links (Right-Aligned) */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 relative"
            aria-label="Main Navigation"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 font-sans text-[13px] xl:text-sm rounded-xl transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white",
                    active
                      ? "text-white dark:text-zinc-900 font-bold"
                      : "text-zinc-700 dark:text-zinc-300 font-normal hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : "activeNavPill"}
                      className="absolute inset-0 rounded-xl bg-zinc-900 dark:bg-white"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <span
            className="hidden lg:block h-5 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1"
            aria-hidden="true"
          />

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* Outlined Pill Resume CTA */}
          <a
            href="/api/resume/download"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Siddharth Varpe's Resume PDF"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 px-4 py-2 font-sans text-xs sm:text-sm font-bold text-zinc-900 dark:text-white transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.75} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Trigger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={cn(
              "lg:hidden flex items-center justify-center min-h-[40px] min-w-[40px] p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-95 transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
            )}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] z-50 bg-white/98 dark:bg-[#091019]/98 backdrop-blur-2xl border-t border-zinc-200 dark:border-zinc-800 lg:hidden flex flex-col overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col justify-between flex-1 px-4 py-5 sm:px-6 space-y-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
              <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
                {PUBLIC_NAV_ITEMS.map((item) => {
                  const active = isItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 font-sans text-sm rounded-xl transition-colors min-h-[48px]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white",
                        active
                          ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold"
                          : "text-zinc-700 dark:text-zinc-300 font-normal hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-70" />
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-4">
                <a
                  href="/api/resume/download"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 h-11 font-sans text-xs sm:text-sm font-bold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Resume (PDF)</span>
                </a>

                <div className="flex items-center justify-between font-sans text-[11px] text-zinc-500 dark:text-zinc-400 pt-1">
                  <span>Siddharth Varpe</span>
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
