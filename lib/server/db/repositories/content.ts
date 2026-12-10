import "server-only";
import { cache } from "react";
import crypto from "node:crypto";
import {
  cachedPortfolioQuery,
  isNeonConfigured,
  neonInsert,
  neonQuery,
  neonQueryOne,
  neonUpdateBy,
} from "@/lib/neon/client";
import type {
  AboutRow,
  AchievementRow,
  CertificationRow,
  ContactSettingsRow,
  ExperienceRow,
  HeroRow,
  MetricRow,
  ProfileRow,
  ProjectRow,
  ResumeRow,
  SeoRow,
  SiteContentRow,
  SkillCategoryRow,
  SkillRow,
} from "@/lib/neon/types";
import { withDatabaseErrorHandling } from "../errors";
import { getStore } from "../store";
import {
  mapProfileFromDb,
  mapHeroFromDb,
  mapAboutFromDb,
  mapSkillFromDb,
  mapSkillCategoryFromDb,
  mapProjectFromDb,
  mapExperienceFromDb,
  mapAchievementFromDb,
  mapCertificationFromDb,
  mapMetricFromDb,
  mapContactSettingsFromDb,
  mapResumeFromDb,
  mapSeoFromDb,
  mapSiteContentFromDb,
} from "../mappers";
import {
  DEFAULT_SKILL_CATEGORIES,
  DEFAULT_SKILLS_PAGE_SETTINGS,
} from "../default-skills-page-settings";
import type {
  ProfileDocument,
  HeroDocument,
  AboutDocument,
  SkillDocument,
  SkillCategoryDocument,
  SkillsPageSettings,
  ExperienceDocument,
  ProjectDocument,
  AchievementDocument,
  CertificationDocument,
  MetricDocument,
  ContactSettingsDocument,
  ContactMessageDocument,
  ResumeMetadataDocument,
  SeoMetadataDocument,
  SiteContentDocument,
  PageHeroConfig,
  FeaturedSectionConfig,
  TechnicalTaxonomyConfig,
  DistinctionsSectionConfig,
  DistinctionMetrics,
  OpportunitiesSectionConfig,
  FooterSectionConfig,
  AboutSectionConfig,
  ResolvedAboutMetric,
  PublishedAboutPageData,
  OperationalEvidenceItem,
} from "@/types/models";
import { DEFAULT_PAGE_HEROES } from "../default-page-heroes";
import { DEFAULT_FEATURED_SECTION } from "../default-featured-section";
import { parseDateForSort } from "@/lib/utils/date-format";
import { DEFAULT_TECHNICAL_TAXONOMY } from "../default-technical-taxonomy";
import { DEFAULT_DISTINCTIONS_SECTION } from "../default-distinctions-section";
import { DEFAULT_OPPORTUNITIES_SECTION } from "../default-opportunities-section";
import { DEFAULT_FOOTER_SECTION } from "../default-footer-section";
import { DEFAULT_ABOUT_SECTION } from "../default-about-section";

const MAX_PUBLIC_LIMIT = 50;

/**
 * Fetch the public developer profile from Neon PostgreSQL (cached + deduplicated).
 */
export const getPublishedProfile = cache(async (): Promise<ProfileDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-profile"], ["profile"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<ProfileRow>("SELECT * FROM public.profiles LIMIT 1");
          if (row) return mapProfileFromDb(row);
        } catch (error) {
          console.warn("[Neon] getPublishedProfile query issue:", error instanceof Error ? error.message : error);
        }
      }
      return getStore().profile || null;
    });
  }, "Failed to retrieve public profile");
});

/**
 * Fetch published hero section data from Neon PostgreSQL (cached + deduplicated).
 */
export const getPublishedHero = cache(async (): Promise<HeroDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-hero"], ["hero"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<HeroRow>(
            "SELECT * FROM public.heroes WHERE status = 'published' LIMIT 1"
          );
          if (row) return mapHeroFromDb(row);
        } catch (error) {
          console.warn("[Neon] getPublishedHero query issue:", error instanceof Error ? error.message : error);
        }
      }
      const store = getStore();
      return store.hero || null;
    });
  }, "Failed to retrieve hero section");
});

/**
 * Fetch published about section narrative from Neon PostgreSQL (cached + deduplicated).
 */
export const getPublishedAbout = cache(async (): Promise<AboutDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-about"], ["about"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<AboutRow>(
            "SELECT * FROM public.abouts WHERE status = 'published' LIMIT 1"
          );
          if (row) return mapAboutFromDb(row);
        } catch (error) {
          console.warn("[Neon] getPublishedAbout query issue:", error instanceof Error ? error.message : error);
        }
      }
      const store = getStore();
      return store.about || null;
    });
  }, "Failed to retrieve about section");
});

/**
 * Fetch published skills sorted by order ascending from Neon PostgreSQL.
 */
export const getPublishedSkills = cache(
  async (category?: SkillDocument["category"]): Promise<SkillDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const cacheKey = category ? ["public-skills", category] : ["public-skills", "all"];
      return cachedPortfolioQuery(cacheKey, ["skills"], async () => {
        if (isNeonConfigured()) {
          try {
            const rows = category
              ? await neonQuery<SkillRow>(
                  `SELECT * FROM public.skills WHERE status = 'published' AND category = $1 ORDER BY COALESCE("order", display_order, 0) ASC`,
                  [category]
                )
              : await neonQuery<SkillRow>(
                  `SELECT * FROM public.skills WHERE status = 'published' ORDER BY COALESCE("order", display_order, 0) ASC`
                );
            if (rows.length > 0) return rows.map(mapSkillFromDb);
          } catch (error) {
            console.warn("[Neon] getPublishedSkills query issue:", error instanceof Error ? error.message : error);
          }
        }
        let items = getStore().skills.filter((s) => s.status === "published");
        if (category) {
          items = items.filter((s) => s.category === category);
        }
        return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      });
    }, "Failed to retrieve published skills");
  }
);

export interface ComputedSkillsHeroMetric {
  id: string;
  value: string;
  label: string;
  supportingText: string;
  icon: string;
}

export interface PublishedSkillsPageData {
  settings: SkillsPageSettings;
  categories: SkillCategoryDocument[];
  skills: SkillDocument[];
  metrics: ComputedSkillsHeroMetric[];
}

/**
 * Fetch published skill categories sorted by display_order ascending.
 */
export const getPublishedSkillCategories = cache(async (): Promise<SkillCategoryDocument[]> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-skill-categories"], ["skill-categories"], async () => {
      if (isNeonConfigured()) {
        try {
          const rows = await neonQuery<SkillCategoryRow>(
            "SELECT * FROM public.skill_categories WHERE enabled = true ORDER BY display_order ASC"
          );
          if (rows.length > 0) return rows.map(mapSkillCategoryFromDb);
        } catch (error) {
          console.warn(
            "[Neon] getPublishedSkillCategories query issue:",
            error instanceof Error ? error.message : error
          );
        }
      }
      const store = getStore();
      const categories =
        store.skillCategories && store.skillCategories.length > 0
          ? store.skillCategories
          : DEFAULT_SKILL_CATEGORIES;
      return categories
        .filter((c) => c.enabled)
        .sort((a, b) => (a.display_order ?? a.order ?? 0) - (b.display_order ?? b.order ?? 0));
    });
  }, "Failed to retrieve published skill categories");
});

/**
 * Fetch skills page settings from site_content.
 */
export const getSkillsPageSettings = cache(async (): Promise<SkillsPageSettings> => {
  return withDatabaseErrorHandling(async () => {
    const siteContent = await getPublishedSiteContent();
    return siteContent?.skillsPageSettings || DEFAULT_SKILLS_PAGE_SETTINGS;
  }, "Failed to retrieve skills page settings");
});

/**
 * Aggregates all data required for the Skills page via parallel cached queries.
 */
export const getPublishedSkillsPageData = cache(async (): Promise<PublishedSkillsPageData> => {
  return withDatabaseErrorHandling(async () => {
    const [settings, categories, skills] = await Promise.all([
      getSkillsPageSettings(),
      getPublishedSkillCategories(),
      getPublishedSkills(),
    ]);

    const totalSkillsCount = skills.length;
    const totalDomainsCount = categories.length;

    const computedMetrics: ComputedSkillsHeroMetric[] = (settings.metrics || [])
      .filter((m) => m.enabled)
      .sort((a, b) => a.order - b.order)
      .map((m) => {
        let value = "";
        const label = m.label;
        if (m.type === "tech_count") {
          value = `${totalSkillsCount}+`;
        } else if (m.type === "domain_count") {
          value = `${totalDomainsCount}+`;
        } else {
          value = m.customValue || m.label;
        }
        return {
          id: m.id,
          value,
          label,
          supportingText: m.supportingText,
          icon: m.icon,
        };
      });

    return {
      settings,
      categories,
      skills,
      metrics: computedMetrics,
    };
  }, "Failed to retrieve published skills page data");
});

/**
 * Fetch published projects with optional featured filter and bounded limit.
 */
export const getPublishedProjects = cache(
  async (options?: { featuredOnly?: boolean; limit?: number }): Promise<ProjectDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const safeLimit = Math.min(Math.max(1, options?.limit ?? MAX_PUBLIC_LIMIT), MAX_PUBLIC_LIMIT);
      const featuredOnly = Boolean(options?.featuredOnly);
      return cachedPortfolioQuery(
        ["public-projects", String(featuredOnly), String(safeLimit)],
        ["projects"],
        async () => {
          if (isNeonConfigured()) {
            try {
              const rows = featuredOnly
                ? await neonQuery<ProjectRow>(
                    `SELECT * FROM public.projects WHERE status = 'published' AND featured = true ORDER BY COALESCE("order", display_order, 0) ASC LIMIT $1`,
                    [safeLimit]
                  )
                : await neonQuery<ProjectRow>(
                    `SELECT * FROM public.projects WHERE status = 'published' ORDER BY COALESCE("order", display_order, 0) ASC LIMIT $1`,
                    [safeLimit]
                  );
              if (rows.length > 0) return rows.map(mapProjectFromDb);
            } catch (error) {
              console.warn(
                "[Neon] getPublishedProjects query issue:",
                error instanceof Error ? error.message : error
              );
            }
          }
          let items = getStore().projects.filter((p) => p.status === "published");
          if (featuredOnly) {
            items = items.filter((p) => p.featured === true);
          }
          return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).slice(0, safeLimit);
        }
      );
    }, "Failed to retrieve published projects");
  }
);

/**
 * Fetch a single published project by its unique slug using partial slug index.
 */
export const getPublishedProjectBySlug = cache(
  async (slug: string): Promise<ProjectDocument | null> => {
    return withDatabaseErrorHandling(async () => {
      return cachedPortfolioQuery(["public-project-slug", slug], ["projects"], async () => {
        if (isNeonConfigured()) {
          try {
            const row = await neonQueryOne<ProjectRow>(
              "SELECT * FROM public.projects WHERE slug = $1 AND status = 'published' LIMIT 1",
              [slug]
            );
            if (row) return mapProjectFromDb(row);
          } catch (error) {
            console.warn(
              "[Neon] getPublishedProjectBySlug query issue:",
              error instanceof Error ? error.message : error
            );
          }
        }
        return getStore().projects.find((p) => p.slug === slug && p.status === "published") || null;
      });
    }, "Failed to retrieve project details");
  }
);

/**
 * Fetch the single latest published Professional Track record for Home page.
 */
export const getLatestPublishedExperience = cache(async (): Promise<ExperienceDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-latest-experience"], ["experience"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<ExperienceRow>(
            "SELECT * FROM public.experiences WHERE status = 'published' ORDER BY start_date DESC, created_at DESC LIMIT 1"
          );
          if (row) return mapExperienceFromDb(row);
        } catch (error) {
          console.warn(
            "[Neon] getLatestPublishedExperience query issue:",
            error instanceof Error ? error.message : error
          );
        }
      }
      const published = getStore()
        .experience.filter((e) => e.status === "published")
        .sort((a, b) => {
          const timeA = parseDateForSort(a.startDate);
          const timeB = parseDateForSort(b.startDate);
          if (timeB !== timeA) return timeB - timeA;
          const createA = new Date(a.createdAt || 0).getTime();
          const createB = new Date(b.createdAt || 0).getTime();
          if (createB !== createA) return createB - createA;
          return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
        });
      return published[0] || null;
    });
  }, "Failed to retrieve latest published experience");
});

/**
 * Fetch all published experience timeline items sorted latest to oldest.
 */
export const getPublishedExperience = cache(async (): Promise<ExperienceDocument[]> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-experiences"], ["experience"], async () => {
      if (isNeonConfigured()) {
        try {
          const rows = await neonQuery<ExperienceRow>(
            "SELECT * FROM public.experiences WHERE status = 'published' ORDER BY start_date DESC, created_at DESC"
          );
          if (rows.length > 0) return rows.map(mapExperienceFromDb);
        } catch (error) {
          console.warn(
            "[Neon] getPublishedExperience query issue:",
            error instanceof Error ? error.message : error
          );
        }
      }
      return getStore()
        .experience.filter((e) => e.status === "published")
        .sort((a, b) => {
          const timeA = parseDateForSort(a.startDate);
          const timeB = parseDateForSort(b.startDate);
          if (timeB !== timeA) return timeB - timeA;
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        });
    });
  }, "Failed to retrieve published experience");
});

/**
 * Fetches unified dynamic chronological timeline for Experience page.
 */
export async function getPublishedExperienceTimeline(): Promise<ExperienceDocument[]> {
  const experiences = [...(await getPublishedExperience())];

  const hasEducation = experiences.some(
    (e) =>
      e.type === "education" ||
      e.company.toLowerCase().includes("university") ||
      e.company.toLowerCase().includes("sppu")
  );

  if (!hasEducation) {
    const siteContent = await getPublishedSiteContent();
    const aboutTimeline = siteContent?.aboutSection?.timeline || DEFAULT_ABOUT_SECTION.timeline;
    const eduItem = aboutTimeline.find((t) => t.category === "education" && t.enabled !== false);

    if (eduItem) {
      const periodParts = eduItem.period.split(/–|-/);
      const startYear = periodParts[0]?.trim() || "2024";
      const endYear = periodParts[1]?.trim() || "2028";
      const isCurrent = eduItem.period.toLowerCase().includes("present");

      experiences.push({
        id: eduItem.id || "edu-sppu",
        _id: eduItem.id || "edu-sppu",
        type: "education",
        role: eduItem.title || "Undergraduate Engineer",
        company:
          eduItem.organization ||
          "Ajeenkya DY Patil School of Engineering Affiliated to Savitribai Phule Pune University",
        location: "Pune, Maharashtra, India",
        employmentType: "Education",
        workMode: "On-site",
        startDate: startYear,
        endDate: isCurrent ? undefined : endYear,
        current: isCurrent,
        description:
          "Pursuing undergraduate degree with a strong focus on software engineering, problem solving, and modern technologies.",
        responsibilities: eduItem.subtitle ? [eduItem.subtitle] : [],
        technologies: [],
        highlights: [],
        metrics: [],
        order: eduItem.order ?? 99,
        status: "published",
        createdAt: new Date("2024-01-01T00:00:00.000Z"),
        updatedAt: new Date("2024-01-01T00:00:00.000Z"),
      });
    }
  }

  return experiences.sort((a, b) => {
    const timeA = parseDateForSort(a.startDate);
    const timeB = parseDateForSort(b.startDate);
    if (timeB !== timeA) return timeB - timeA;
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });
}

/**
 * Resolves operational evidence metrics from published experience records.
 */
export function getPublishedOperationalEvidence(
  experiences: ExperienceDocument[]
): OperationalEvidenceItem[] {
  const items: OperationalEvidenceItem[] = [];

  for (const exp of experiences) {
    if (!exp.highlights || exp.highlights.length === 0) continue;

    for (const hl of exp.highlights) {
      if (hl.enabled === false) continue;

      if (hl.type === "crm") {
        const custMetric = hl.metrics?.find(
          (m) =>
            m.includes("2,000") ||
            m.includes("3,000") ||
            m.toLowerCase().includes("customer") ||
            m.toLowerCase().includes("record")
        );
        items.push({
          id: `oe-${hl.id}-crm`,
          label: "Customers Managed",
          value: custMetric || "2,000+",
          supportingText: hl.title,
          icon: "users",
          sourceContext: "CRM Platform",
          sourceUrl: hl.destinationUrl || exp.ctaUrl || "/projects",
          order: 1,
          enabled: true,
        });

        const speedMetric = hl.metrics?.find(
          (m) =>
            m.includes("90%") ||
            m.includes("80%") ||
            m.toLowerCase().includes("retrieval") ||
            m.toLowerCase().includes("faster")
        );
        if (speedMetric) {
          items.push({
            id: `oe-${hl.id}-speed`,
            label: "Faster Data Retrieval",
            value: speedMetric.startsWith("~") ? speedMetric.slice(1) : speedMetric,
            supportingText: "Query Optimization",
            icon: "clock",
            sourceContext: "CRM Platform",
            sourceUrl: hl.destinationUrl || exp.ctaUrl || "/projects",
            order: 4,
            enabled: true,
          });
        }
      }

      if (hl.type === "inventory") {
        const txnMetric = hl.metrics?.find(
          (m) => m.includes("10,000") || m.toLowerCase().includes("transaction")
        );
        items.push({
          id: `oe-${hl.id}-tx`,
          label: "Daily Transactions",
          value: txnMetric || "10,000+",
          supportingText: hl.title,
          icon: "database",
          sourceContext: "Production Environment",
          sourceUrl: hl.destinationUrl || exp.ctaUrl || "/projects",
          order: 2,
          enabled: true,
        });

        const redMetric = hl.metrics?.find(
          (m) =>
            m.includes("65–75%") ||
            m.includes("65-75%") ||
            m.includes("manual") ||
            m.includes("reduction")
        );
        items.push({
          id: `oe-${hl.id}-auto`,
          label: "Manual Operations Reduced",
          value: redMetric || "65–75%",
          supportingText: "Automated Workflows",
          icon: "zap",
          sourceContext: "Through Automation",
          sourceUrl: hl.destinationUrl || exp.ctaUrl || "/projects",
          order: 3,
          enabled: true,
        });

        const stockRetrieval = hl.metrics?.find(
          (m) => m.includes("80–90%") || m.includes("80-90%")
        );
        if (stockRetrieval && !items.some((i) => i.label === "Faster Data Retrieval")) {
          items.push({
            id: `oe-${hl.id}-stock`,
            label: "Faster Data Retrieval",
            value: stockRetrieval,
            supportingText: "Inventory Platform",
            icon: "clock",
            sourceContext: "Inventory Platform",
            sourceUrl: hl.destinationUrl || exp.ctaUrl || "/projects",
            order: 4,
            enabled: true,
          });
        }
      }
    }
  }

  const uniqueItems = Array.from(new Map(items.map((i) => [i.label, i])).values());
  return uniqueItems.sort((a, b) => a.order - b.order);
}

/**
 * Fetch published achievements sorted by order ascending from Neon PostgreSQL.
 */
export const getPublishedAchievements = cache(
  async (options?: { featuredOnly?: boolean }): Promise<AchievementDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const featuredOnly = Boolean(options?.featuredOnly);
      return cachedPortfolioQuery(
        ["public-achievements", String(featuredOnly)],
        ["achievements"],
        async () => {
          if (isNeonConfigured()) {
            try {
              const rows = featuredOnly
                ? await neonQuery<AchievementRow>(
                    `SELECT * FROM public.achievements WHERE status = 'published' AND featured = true ORDER BY COALESCE("order", display_order, 0) ASC`
                  )
                : await neonQuery<AchievementRow>(
                    `SELECT * FROM public.achievements WHERE status = 'published' ORDER BY COALESCE("order", display_order, 0) ASC`
                  );
              if (rows.length > 0) return rows.map(mapAchievementFromDb);
            } catch (error) {
              console.warn(
                "[Neon] getPublishedAchievements query issue:",
                error instanceof Error ? error.message : error
              );
            }
          }
          let items = getStore().achievements.filter((a) => a.status === "published");
          if (featuredOnly) {
            items = items.filter((a) => a.featured === true);
          }
          return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        }
      );
    }, "Failed to retrieve published achievements");
  }
);

/**
 * Fetch latest published certifications for Home page preview.
 */
export const getLatestPublishedCertifications = cache(
  async (limit: number = 2): Promise<CertificationDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const safeLimit = Math.max(1, Math.min(limit, 10));
      return cachedPortfolioQuery(
        ["public-latest-certifications", String(safeLimit)],
        ["certifications"],
        async () => {
          if (isNeonConfigured()) {
            try {
              const rows = await neonQuery<CertificationRow>(
                "SELECT * FROM public.certifications WHERE status = 'published' ORDER BY issue_date DESC NULLS LAST, created_at DESC LIMIT $1",
                [safeLimit]
              );
              if (rows.length > 0) return rows.map(mapCertificationFromDb);
            } catch (error) {
              console.warn(
                "[Neon] getLatestPublishedCertifications query issue:",
                error instanceof Error ? error.message : error
              );
            }
          }
          return getStore()
            .certifications.filter((c) => c.status === "published")
            .sort((a, b) => {
              const dateA = parseDateForSort(a.issueDate || a.date);
              const dateB = parseDateForSort(b.issueDate || b.date);
              if (dateB !== dateA) return dateB - dateA;
              const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
              const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
              return timeB - timeA;
            })
            .slice(0, safeLimit);
        }
      );
    }, "Failed to retrieve latest published certifications");
  }
);

/**
 * Fetch published certifications sorted latest to oldest.
 */
export const getPublishedCertifications = cache(
  async (options?: {
    featuredOnly?: boolean;
    limit?: number;
  }): Promise<CertificationDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const featuredOnly = Boolean(options?.featuredOnly);
      const limit = options?.limit ? Math.max(1, Math.min(options.limit, MAX_PUBLIC_LIMIT)) : null;
      return cachedPortfolioQuery(
        ["public-certifications", String(featuredOnly), String(limit ?? "all")],
        ["certifications"],
        async () => {
          if (isNeonConfigured()) {
            try {
              const params: unknown[] = [];
              let sql = "SELECT * FROM public.certifications WHERE status = 'published'";
              if (featuredOnly) {
                sql += " AND featured = true";
              }
              sql += " ORDER BY issue_date DESC NULLS LAST, created_at DESC";
              if (limit) {
                params.push(limit);
                sql += ` LIMIT $${params.length}`;
              }
              const rows = await neonQuery<CertificationRow>(sql, params);
              if (rows.length > 0) return rows.map(mapCertificationFromDb);
            } catch (error) {
              console.warn(
                "[Neon] getPublishedCertifications query issue:",
                error instanceof Error ? error.message : error
              );
            }
          }
          let items = getStore().certifications.filter((c) => c.status === "published");
          if (featuredOnly) {
            items = items.filter((c) => c.featured === true);
          }
          const sorted = items.sort((a, b) => {
            const dateA = parseDateForSort(a.issueDate || a.date);
            const dateB = parseDateForSort(b.issueDate || b.date);
            if (dateB !== dateA) return dateB - dateA;
            const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return timeB - timeA;
          });
          return limit ? sorted.slice(0, limit) : sorted;
        }
      );
    }, "Failed to retrieve published certifications");
  }
);

/**
 * Fetch published key metrics sorted by order ascending from Neon PostgreSQL.
 */
export const getPublishedMetrics = cache(
  async (options?: { featuredOnly?: boolean }): Promise<MetricDocument[]> => {
    return withDatabaseErrorHandling(async () => {
      const featuredOnly = Boolean(options?.featuredOnly);
      return cachedPortfolioQuery(["public-metrics", String(featuredOnly)], ["metrics"], async () => {
        if (isNeonConfigured()) {
          try {
            const rows = featuredOnly
              ? await neonQuery<MetricRow>(
                  `SELECT * FROM public.metrics WHERE status = 'published' AND featured = true ORDER BY COALESCE("order", display_order, 0) ASC`
                )
              : await neonQuery<MetricRow>(
                  `SELECT * FROM public.metrics WHERE status = 'published' ORDER BY COALESCE("order", display_order, 0) ASC`
                );
            if (rows.length > 0) return rows.map(mapMetricFromDb);
          } catch (error) {
            console.warn(
              "[Neon] getPublishedMetrics query issue:",
              error instanceof Error ? error.message : error
            );
          }
        }
        let items = getStore().metrics.filter((m) => m.status === "published");
        if (featuredOnly) {
          items = items.filter((m) => m.featured === true);
        }
        return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      });
    }, "Failed to retrieve published metrics");
  }
);

/**
 * Fetch public contact settings and social links from Neon PostgreSQL.
 */
export const getPublishedContactSettings = cache(
  async (): Promise<ContactSettingsDocument | null> => {
    return withDatabaseErrorHandling(async () => {
      return cachedPortfolioQuery(["public-contact-settings"], ["contact-settings"], async () => {
        if (isNeonConfigured()) {
          try {
            const row = await neonQueryOne<ContactSettingsRow>(
              "SELECT * FROM public.contact_settings LIMIT 1"
            );
            if (row) return mapContactSettingsFromDb(row);
          } catch (error) {
            console.warn(
              "[Neon] getPublishedContactSettings query issue:",
              error instanceof Error ? error.message : error
            );
          }
        }
        return getStore().contactSettings || null;
      });
    }, "Failed to retrieve contact settings");
  }
);

/**
 * Fetch current active resume metadata for download from Neon PostgreSQL.
 */
export const getActiveResume = cache(async (): Promise<ResumeMetadataDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-active-resume"], ["resumes"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<ResumeRow>(
            "SELECT * FROM public.resumes WHERE active = true AND archived = false AND download_enabled = true LIMIT 1"
          );
          if (row) return mapResumeFromDb(row);
        } catch (error) {
          console.warn("[Neon] getActiveResume query issue:", error instanceof Error ? error.message : error);
        }
      }
      return (
        getStore().resumes.find((r) => r.active && !r.archived && r.downloadEnabled) || null
      );
    });
  }, "Failed to retrieve active resume");
});

/**
 * Fetch global SEO metadata from Neon PostgreSQL.
 */
export const getPublishedSeo = cache(async (): Promise<SeoMetadataDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-seo"], ["seo"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<SeoRow>("SELECT * FROM public.seo LIMIT 1");
          if (row) return mapSeoFromDb(row);
        } catch (error) {
          console.warn("[Neon] getPublishedSeo query issue:", error instanceof Error ? error.message : error);
        }
      }
      return getStore().seo || null;
    });
  }, "Failed to retrieve SEO metadata");
});

/**
 * Fetch site content elements (footer, global CTA, section configs) from Neon PostgreSQL.
 */
export const getPublishedSiteContent = cache(async (): Promise<SiteContentDocument | null> => {
  return withDatabaseErrorHandling(async () => {
    return cachedPortfolioQuery(["public-site-content"], ["site-content"], async () => {
      if (isNeonConfigured()) {
        try {
          const row = await neonQueryOne<SiteContentRow>(
            "SELECT * FROM public.site_content LIMIT 1"
          );
          if (row) return mapSiteContentFromDb(row);
        } catch (error) {
          console.warn(
            "[Neon] getPublishedSiteContent query issue:",
            error instanceof Error ? error.message : error
          );
        }
      }
      return getStore().siteContent || null;
    });
  }, "Failed to retrieve site content");
});

export async function getPageHero(pageKey: string): Promise<PageHeroConfig | null> {
  const siteContent = await getPublishedSiteContent();
  if (siteContent?.pageHeroes && siteContent.pageHeroes[pageKey]) {
    return siteContent.pageHeroes[pageKey];
  }
  return DEFAULT_PAGE_HEROES[pageKey] || null;
}

export async function getPublishedFeaturedSection(): Promise<FeaturedSectionConfig> {
  const siteContent = await getPublishedSiteContent();
  if (siteContent?.featuredSection) {
    return siteContent.featuredSection;
  }
  return DEFAULT_FEATURED_SECTION;
}

export async function getPublishedTechnicalTaxonomy(): Promise<TechnicalTaxonomyConfig> {
  const siteContent = await getPublishedSiteContent();
  if (siteContent?.technicalTaxonomy) {
    return siteContent.technicalTaxonomy;
  }
  return DEFAULT_TECHNICAL_TAXONOMY;
}

export async function getPublishedDistinctionsSection(): Promise<DistinctionsSectionConfig> {
  const siteContent = await getPublishedSiteContent();
  if (siteContent?.distinctionsSection) {
    return {
      ...DEFAULT_DISTINCTIONS_SECTION,
      ...siteContent.distinctionsSection,
      decorativeVisual: {
        ...DEFAULT_DISTINCTIONS_SECTION.decorativeVisual,
        ...(siteContent.distinctionsSection.decorativeVisual || {}),
      },
      metrics: {
        ...DEFAULT_DISTINCTIONS_SECTION.metrics,
        ...(siteContent.distinctionsSection.metrics || {}),
      },
      cta: {
        ...DEFAULT_DISTINCTIONS_SECTION.cta,
        ...(siteContent.distinctionsSection.cta || {}),
      },
    };
  }
  return DEFAULT_DISTINCTIONS_SECTION;
}

export async function getPublishedOpportunitiesSection(): Promise<OpportunitiesSectionConfig> {
  const siteContent = await getPublishedSiteContent();
  if (siteContent?.opportunitiesSection) {
    return {
      ...DEFAULT_OPPORTUNITIES_SECTION,
      ...siteContent.opportunitiesSection,
      badges:
        siteContent.opportunitiesSection.badges &&
        siteContent.opportunitiesSection.badges.length > 0
          ? siteContent.opportunitiesSection.badges
          : DEFAULT_OPPORTUNITIES_SECTION.badges,
    };
  }
  return DEFAULT_OPPORTUNITIES_SECTION;
}

export interface PublishedFooterData {
  config: FooterSectionConfig;
  derivedMetrics: {
    projectsCount: string;
    awardsCount: string;
    opportunitiesStatus: string;
  };
  brand: {
    name: string;
    title: string;
    description: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export const getPublishedFooterData = cache(async (): Promise<PublishedFooterData> => {
  const [siteContent, profile, projects, achievements] = await Promise.all([
    getPublishedSiteContent(),
    getPublishedProfile(),
    getPublishedProjects(),
    getPublishedAchievements(),
  ]);

  const rawConfig = siteContent?.footerSection;
  const config: FooterSectionConfig = {
    ...DEFAULT_FOOTER_SECTION,
    ...(rawConfig || {}),
    metrics: {
      ...DEFAULT_FOOTER_SECTION.metrics,
      ...(rawConfig?.metrics || {}),
    },
    connect: {
      ...DEFAULT_FOOTER_SECTION.connect,
      ...(rawConfig?.connect || {}),
    },
    artwork: {
      ...DEFAULT_FOOTER_SECTION.artwork,
      ...(rawConfig?.artwork || {}),
    },
    bottomBar: {
      ...DEFAULT_FOOTER_SECTION.bottomBar,
      ...(rawConfig?.bottomBar || {}),
    },
  };

  const projectCountNum = projects?.length ?? 10;
  const projectsCountStr =
    config.metrics.projectsValue ||
    (projectCountNum >= 10 ? `${projectCountNum}+` : `${projectCountNum}`);

  const awardCountNum = achievements?.length ?? 2;
  const awardsCountStr = config.metrics.awardsValue || `${awardCountNum}`;
  const opportunitiesStatus = config.metrics.opportunitiesValue || "Opportunities";

  const brandName = config.title || profile?.name || "Siddharth Varpe";
  const professionalTitle =
    config.professionalTitle || profile?.title || "SOFTWARE ENGINEER | AI & FULL-STACK";
  const description =
    config.description ||
    siteContent?.footerText ||
    profile?.summary ||
    DEFAULT_FOOTER_SECTION.description;

  const socialLinks = {
    github: config.connect.githubUrl || "https://github.com/siddharth-varpe",
    linkedin: config.connect.linkedinUrl || "https://www.linkedin.com/in/siddharth-varpe",
    email: config.connect.email || profile?.email || "siddharth.varpe0@gmail.com",
  };

  return {
    config,
    derivedMetrics: {
      projectsCount: projectsCountStr,
      awardsCount: awardsCountStr,
      opportunitiesStatus,
    },
    brand: {
      name: brandName,
      title: professionalTitle,
      description,
    },
    socialLinks,
  };
});

export async function getPublishedFooterSection(): Promise<FooterSectionConfig> {
  const data = await getPublishedFooterData();
  return data.config;
}

export const getPublishedAboutPageData = cache(async (): Promise<PublishedAboutPageData> => {
  const [siteContent, profile, about, projects, achievements, certifications] = await Promise.all([
    getPublishedSiteContent(),
    getPublishedProfile(),
    getPublishedAbout(),
    getPublishedProjects(),
    getPublishedAchievements(),
    getPublishedCertifications(),
  ]);

  const rawConfig = siteContent?.aboutSection;
  const config: AboutSectionConfig = {
    ...DEFAULT_ABOUT_SECTION,
    ...(rawConfig || {}),
    contextBadge: {
      ...DEFAULT_ABOUT_SECTION.contextBadge,
      ...(rawConfig?.contextBadge || {}),
    },
    personalDetails: {
      ...DEFAULT_ABOUT_SECTION.personalDetails,
      ...(rawConfig?.personalDetails || {}),
    },
    actions: {
      ...DEFAULT_ABOUT_SECTION.actions,
      ...(rawConfig?.actions || {}),
    },
    backgroundSection: {
      ...DEFAULT_ABOUT_SECTION.backgroundSection,
      ...(rawConfig?.backgroundSection || {}),
    },
    closingVisual: {
      ...DEFAULT_ABOUT_SECTION.closingVisual,
      ...(rawConfig?.closingVisual || {}),
    },
    metrics:
      rawConfig?.metrics && rawConfig.metrics.length > 0
        ? rawConfig.metrics
        : DEFAULT_ABOUT_SECTION.metrics,
    timeline: (rawConfig?.timeline && rawConfig.timeline.length > 0
      ? rawConfig.timeline
      : DEFAULT_ABOUT_SECTION.timeline
    ).map((t) => {
      if (
        t.category === "education" &&
        t.organization.includes("Savitribai Phule Pune University") &&
        !t.organization.includes("Ajeenkya")
      ) {
        return {
          ...t,
          organization:
            "Ajeenkya DY Patil School of Engineering Affiliated to Savitribai Phule Pune University",
        };
      }
      return t;
    }),
    pillars:
      rawConfig?.pillars && rawConfig.pillars.length > 0
        ? rawConfig.pillars
        : DEFAULT_ABOUT_SECTION.pillars,
  };

  if (!rawConfig?.personalDetails?.location && profile?.location) {
    config.personalDetails.location = profile.location;
  }
  if (!rawConfig?.personalDetails?.availability && profile?.availability) {
    config.personalDetails.availability = profile.availability;
  }
  if (!rawConfig?.description && (about?.aboutDescription || about?.primaryDescription)) {
    config.description = about.aboutDescription || about.primaryDescription;
  }
  if (!rawConfig?.backgroundSection?.quote && about?.philosophy) {
    config.backgroundSection.quote = about.philosophy;
  }

  const projectCountNum = projects?.length ?? 10;
  const achievementCountNum = achievements?.length ?? 2;
  const certificationCountNum = certifications?.length ?? 3;

  const resolvedMetrics: ResolvedAboutMetric[] = config.metrics
    .filter((m) => m.enabled)
    .sort((a, b) => a.order - b.order)
    .map((m) => {
      let val = m.customValue || "0";
      if (m.sourceType === "projects") {
        val = projectCountNum >= 10 ? `${projectCountNum}+` : `${projectCountNum}`;
      } else if (m.sourceType === "achievements") {
        val = `${achievementCountNum}`;
      } else if (m.sourceType === "certifications") {
        val = `${certificationCountNum}+`;
      }
      return {
        id: m.id,
        enabled: m.enabled,
        label: m.label,
        value: val,
        supportingText: m.supportingText,
        icon: m.icon,
        order: m.order,
      };
    });

  return {
    config,
    profile,
    about,
    metrics: resolvedMetrics,
  };
});

export async function getPublishedAboutSection(): Promise<AboutSectionConfig> {
  const data = await getPublishedAboutPageData();
  return data.config;
}

export const getDistinctionMetrics = cache(async (): Promise<DistinctionMetrics> => {
  return withDatabaseErrorHandling(async () => {
    const [achievements, certifications] = await Promise.all([
      getPublishedAchievements(),
      getPublishedCertifications(),
    ]);

    const ranksCount = achievements.filter(
      (a) => a.status === "published" && Boolean(a.rank && a.rank.trim().length > 0)
    ).length;

    const certificationsCount = certifications.length;

    const verifiedCount = certifications.filter((c) =>
      Boolean(
        (c.credentialId && c.credentialId.trim()) ||
          (c.credentialUrl && c.credentialUrl.trim()) ||
          (c.verificationUrl && c.verificationUrl.trim())
      )
    ).length;

    const verifiedPercentage =
      certificationsCount > 0 ? Math.round((verifiedCount / certificationsCount) * 100) : 0;

    return {
      ranksCount,
      certificationsCount,
      verifiedPercentage,
    };
  }, "Failed to calculate distinction metrics");
});

/**
 * Persist incoming contact message into Neon PostgreSQL.
 */
export async function saveContactMessage(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
  turnstileVerified: boolean;
  ipHash?: string;
  userAgent?: string;
}): Promise<ContactMessageDocument> {
  return withDatabaseErrorHandling(async () => {
    const now = new Date();
    const id = `msg_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;

    const newDoc: ContactMessageDocument = {
      id,
      _id: id,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      subject: data.subject ? data.subject.trim() : undefined,
      message: data.message.trim(),
      status: "unread",
      emailDeliveryStatus: "pending",
      turnstileVerified: Boolean(data.turnstileVerified),
      createdAt: now,
    };

    if (data.ipHash) newDoc.ipHash = data.ipHash;
    if (data.userAgent) newDoc.userAgent = data.userAgent.slice(0, 300);

    if (isNeonConfigured()) {
      try {
        await neonInsert("contact_messages", {
          id,
          name: newDoc.name,
          email: newDoc.email,
          subject: newDoc.subject || null,
          message: newDoc.message,
          status: newDoc.status,
          email_delivery_status: newDoc.emailDeliveryStatus,
          turnstile_verified: newDoc.turnstileVerified,
          ip_hash: newDoc.ipHash || null,
          user_agent: newDoc.userAgent || null,
          created_at: now.toISOString(),
        });
      } catch (error) {
        console.error(
          "[Neon Error] Failed to insert contact message:",
          error instanceof Error ? error.message : error
        );
      }
    }

    getStore().contactMessages.unshift(newDoc);
    return newDoc;
  }, "Failed to save contact message to database");
}

/**
 * Record email delivery notification status for a stored contact message.
 */
export async function updateContactMessageDelivery(
  id: string,
  delivery: {
    status: "sent" | "failed" | "skipped";
    messageId?: string;
  }
): Promise<void> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        await neonUpdateBy("contact_messages", "id", id, {
          email_delivery_status: delivery.status,
          email_message_id: delivery.messageId || null,
        });
      } catch (error) {
        console.warn(
          "[Neon] updateContactMessageDelivery warning:",
          error instanceof Error ? error.message : error
        );
      }
    }

    const msg = getStore().contactMessages.find((m) => m.id === id || m._id === id);
    if (msg) {
      msg.emailDeliveryStatus = delivery.status;
      if (delivery.messageId) {
        msg.emailMessageId = delivery.messageId;
      }
    }
  }, "Failed to update contact message delivery status");
}
