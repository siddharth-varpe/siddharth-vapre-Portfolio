import { buildMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import * as React from "react";
import type { Metadata } from "next";
import { Mail, MessageSquare, ArrowUpRight, ShieldCheck, Clock, MapPin, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/public/icons";
import { DynamicHero } from "@/components/public/dynamic-hero";
import {
  Container,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  BodyText,
  TechnicalLabel,
} from "@/components/ui";
import { ContactForm } from "@/components/public/contact-form";
import { getPublishedProfile, getPageHero } from "@/lib/server/db/repositories/content";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Inquiries | Siddharth Varpe",
  description:
    "Direct contact pipeline, verified communication channels, and secure inquiry transmission for software engineer Siddharth Varpe.",
  pathname: "/contact",
});

export default async function ContactPage() {
  const [profile, pageHero] = await Promise.all([
    getPublishedProfile(),
    getPageHero("contact"),
  ]);
  const email = profile?.email || "siddharth.varpe0@gmail.com";
  const location = profile?.location || "Pune, Maharashtra, India";

  const breadcrumbs = generateBreadcrumbJsonLd([{ name: "Contact", path: "/contact" }]);

  return (
    <div className="space-y-8 sm:space-y-12 pb-14 sm:pb-20">
      <JsonLd data={breadcrumbs} />
      <DynamicHero pageKey="contact" config={pageHero} />

      <Container size="public" className="space-y-8 sm:space-y-14">
        {/* Main Grid: Interactive Form & Direct Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7" id="contact-form">
            <ContactForm />
          </div>

          {/* Right Column: Direct Channels & Operational SLA (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <TechnicalLabel>DIRECT CHANNELS</TechnicalLabel>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Alternative Contact Pathways
              </h2>
              <BodyText className="text-sm text-foreground-secondary leading-relaxed">
                Prefer direct communication? Reach out through verified professional channels or schedule an engineering conversation.
              </BodyText>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href={`mailto:${email}`}
                className="p-4 rounded-xl border border-border bg-surface/80 hover:border-accent/60 transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-foreground-muted block">
                        Direct Email
                      </span>
                      <span className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors break-all">
                        {email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent transition-colors" />
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/siddharth-varpe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-border bg-surface/80 hover:border-accent/60 transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <LinkedinIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-foreground-muted block">
                        LinkedIn Profile
                      </span>
                      <span className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
                        linkedin.com/in/siddharth-varpe
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent transition-colors" />
                </div>
              </a>

              <a
                href="https://github.com/Siddharth-Varpe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-border bg-surface/80 hover:border-accent/60 transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-foreground">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-foreground-muted block">
                        GitHub Profile
                      </span>
                      <span className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
                        github.com/Siddharth-Varpe
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent transition-colors" />
                </div>
              </a>

              <a
                href="/api/resume/download"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-border bg-surface/80 hover:border-accent/60 transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 flex items-center justify-center text-accent">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-foreground-muted block">
                        Official Résumé
                      </span>
                      <span className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
                        Download Verified PDF
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent transition-colors" />
                </div>
              </a>
            </div>

            {/* Response SLA / Verification Card */}
            <Card className="bg-surface border-border shadow-md">
              <CardHeader className="space-y-1 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <TechnicalLabel>OPERATIONAL EXPECTATION</TechnicalLabel>
                </div>
                <CardTitle className="text-base font-semibold">Response Protocols</CardTitle>
                <CardDescription className="text-xs">
                  All messages submitted via the contact pipeline or direct email are received personally by Siddharth.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5 text-xs font-mono">
                <div className="flex items-center justify-between py-1.5 border-b border-border/60">
                  <span className="text-foreground-muted flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> TURNAROUND
                  </span>
                  <span className="text-foreground font-semibold">24–48 Hours SLA</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-border/60">
                  <span className="text-foreground-muted flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" /> LOCATION
                  </span>
                  <span className="text-foreground font-medium">{location}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-border/60">
                  <span className="text-foreground-muted flex items-center gap-1.5">
                    <Globe className="w-3 h-3" /> TIMEZONE
                  </span>
                  <span className="text-foreground">IST (UTC +5:30)</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-foreground-muted flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3 text-blue-500 dark:text-blue-400" /> PROTECTION
                  </span>
                  <span className="text-foreground font-semibold">Rate Limited & Honeypot</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
