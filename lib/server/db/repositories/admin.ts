/* eslint-disable @typescript-eslint/no-explicit-any */
import "server-only";
import crypto from "node:crypto";
import {
  invalidatePortfolioCache,
  isNeonConfigured,
  neonDeleteBy,
  neonInsert,
  neonQuery,
  neonQueryOne,
  neonUpdateBy,
  neonUpsert,
} from "@/lib/neon/client";
import type {
  AboutRow,
  AchievementRow,
  ActivityLogRow,
  CertificationRow,
  ContactMessageRow,
  ContactSettingsRow,
  ExperienceRow,
  HeroRow,
  MediaRow,
  MetricRow,
  ProfileRow,
  ProjectRow,
  ResumeRow,
  RevisionRow,
  SeoRow,
  SiteContentRow,
  SkillCategoryRow,
  SkillRow,
} from "@/lib/neon/types";
import { deleteBlob } from "@/lib/server/storage/blob";
import { parseDateForSort } from "@/lib/utils/date-format";
import { withDatabaseErrorHandling } from "../errors";
import { getStore } from "../store";
import {
  mapAboutFromDb,
  mapAboutToDb,
  mapAchievementFromDb,
  mapAchievementToDb,
  mapActivityLogFromDb,
  mapCertificationFromDb,
  mapCertificationToDb,
  mapContactMessageFromDb,
  mapContactSettingsFromDb,
  mapContactSettingsToDb,
  mapExperienceFromDb,
  mapExperienceToDb,
  mapHeroFromDb,
  mapHeroToDb,
  mapMediaFromDb,
  mapMediaToDb,
  mapMetricFromDb,
  mapMetricToDb,
  mapProfileFromDb,
  mapProfileToDb,
  mapProjectFromDb,
  mapProjectToDb,
  mapResumeFromDb,
  mapResumeToDb,
  mapRevisionFromDb,
  mapSeoFromDb,
  mapSeoToDb,
  mapSiteContentFromDb,
  mapSiteContentToDb,
  mapSkillCategoryFromDb,
  mapSkillCategoryToDb,
  mapSkillFromDb,
  mapSkillToDb,
} from "../mappers";
import {
  DEFAULT_SKILL_CATEGORIES,
  DEFAULT_SKILLS_PAGE_SETTINGS,
} from "../default-skills-page-settings";
import { DEFAULT_PAGE_HEROES } from "../default-page-heroes";
import { DEFAULT_FEATURED_SECTION } from "../default-featured-section";
import { DEFAULT_TECHNICAL_TAXONOMY } from "../default-technical-taxonomy";
import { DEFAULT_DISTINCTIONS_SECTION } from "../default-distinctions-section";
import { DEFAULT_OPPORTUNITIES_SECTION } from "../default-opportunities-section";
import { DEFAULT_FOOTER_SECTION } from "../default-footer-section";
import { DEFAULT_ABOUT_SECTION } from "../default-about-section";
import type {
  AboutDocument,
  AboutSectionConfig,
  AchievementDocument,
  ActivityLogDocument,
  CertificationDocument,
  ContactMessageDocument,
  ContactSettingsDocument,
  ContentStatus,
  DistinctionsSectionConfig,
  ExperienceDocument,
  FeaturedSectionConfig,
  FooterSectionConfig,
  HeroDocument,
  MediaMetadataDocument,
  MetricDocument,
  OpportunitiesSectionConfig,
  PageHeroConfig,
  ProfileDocument,
  ProjectDocument,
  ResumeMetadataDocument,
  RevisionDocument,
  SeoMetadataDocument,
  SiteContentDocument,
  SkillCategoryDocument,
  SkillDocument,
  SkillsPageSettings,
  TechnicalTaxonomyConfig,
} from "@/types";

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export function sanitizePagination(params?: PaginationParams): {
  page: number;
  limit: number;
  skip: number;
} {
  const page = Math.max(1, Math.floor(params?.page ?? DEFAULT_PAGE));
  const limit = Math.min(MAX_LIMIT, Math.max(1, Math.floor(params?.limit ?? DEFAULT_LIMIT)));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;
}

async function fetchAdminSingleton<Row, Doc>(
  table: string,
  mapper: (row: Row) => Doc,
  fallback: () => Doc | null
): Promise<Doc | null> {
  if (isNeonConfigured()) {
    try {
      const row = await neonQueryOne<Row>(`SELECT * FROM public."${table}" LIMIT 1`);
      if (row) return mapper(row);
    } catch (error) {
      console.warn(`[Neon] fetchAdminSingleton(${table}) issue:`, error);
    }
  }
  return fallback();
}

async function fetchAdminById<Row, Doc>(
  table: string,
  id: string,
  mapper: (row: Row) => Doc,
  fallbackList: Doc[]
): Promise<Doc | null> {
  if (isNeonConfigured()) {
    try {
      const row = await neonQueryOne<Row>(`SELECT * FROM public."${table}" WHERE id = $1 LIMIT 1`, [
        id,
      ]);
      if (row) return mapper(row);
    } catch (error) {
      console.warn(`[Neon] fetchAdminById(${table}) issue:`, error);
    }
  }
  return (
    fallbackList.find((item: any) => item.id === id || item._id === id) || null
  );
}

// -----------------------------------------------------------------------------
// AUDITING & REVISION HELPERS
// -----------------------------------------------------------------------------

export async function logAdminActivity(
  activity: Omit<ActivityLogDocument, "_id" | "id" | "timestamp">
): Promise<void> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("act");
    const timestamp = new Date();
    const logEntry: ActivityLogDocument = { ...activity, id, _id: id, timestamp };
    store.activityLogs.unshift(logEntry);
    if (store.activityLogs.length > 200) store.activityLogs.pop();

    if (isNeonConfigured()) {
      try {
        await neonInsert("activity_logs", {
          id,
          event: activity.event,
          category: activity.category,
          status: activity.status,
          actor: activity.actor,
          ip_address_masked: activity.ipAddressMasked || null,
          user_agent: activity.userAgent || null,
          details: activity.details || {},
          timestamp: timestamp.toISOString(),
        });
      } catch (error) {
        console.warn("[Neon] logAdminActivity warning:", error);
      }
    }
  }, "Failed to log administrative activity");
}

export async function recordRevision(
  revision: Omit<RevisionDocument, "_id" | "id" | "timestamp">
): Promise<void> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("rev");
    const timestamp = new Date();
    const entry: RevisionDocument = { ...revision, id, _id: id, timestamp };
    store.revisions.unshift(entry);
    if (store.revisions.length > 200) store.revisions.pop();

    if (isNeonConfigured()) {
      try {
        await neonInsert("revisions", {
          id,
          content_type: revision.contentType,
          content_id: revision.contentId,
          action: revision.action,
          previous_state: revision.previousState || null,
          new_state: revision.newState || null,
          actor: revision.actor,
          timestamp: timestamp.toISOString(),
        });
      } catch (error) {
        console.warn("[Neon] recordRevision warning:", error);
      }
    }
  }, "Failed to record content revision");
}

// -----------------------------------------------------------------------------
// DASHBOARD STATS AGGREGATION (SINGLE-ROUNDTRIP NEON QUERY)
// -----------------------------------------------------------------------------

export interface DashboardStats {
  counts: {
    projectsTotal: number;
    projectsPublished: number;
    projectsDraft: number;
    projectsArchived: number;
    projectsFeatured: number;
    skills: number;
    experience: number;
    achievements: number;
    certifications: number;
    metrics: number;
    messagesTotal: number;
    messagesUnread: number;
  };
  recentActivity: ActivityLogDocument[];
  recentRevisions: RevisionDocument[];
  lastUpdated: string | null;
}

export async function getAdminDashboardStats(): Promise<DashboardStats> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        interface StatsAggregateRow {
          projects_total: string;
          projects_published: string;
          projects_draft: string;
          projects_archived: string;
          projects_featured: string;
          skills_count: string;
          experience_count: string;
          achievements_count: string;
          certifications_count: string;
          metrics_count: string;
          messages_total: string;
          messages_unread: string;
        }

        const [aggRow, activityRows, revisionRows] = await Promise.all([
          neonQueryOne<StatsAggregateRow>(`
            SELECT
              (SELECT COUNT(*) FROM public.projects) AS projects_total,
              (SELECT COUNT(*) FROM public.projects WHERE status = 'published') AS projects_published,
              (SELECT COUNT(*) FROM public.projects WHERE status = 'draft') AS projects_draft,
              (SELECT COUNT(*) FROM public.projects WHERE status = 'archived') AS projects_archived,
              (SELECT COUNT(*) FROM public.projects WHERE featured = true) AS projects_featured,
              (SELECT COUNT(*) FROM public.skills) AS skills_count,
              (SELECT COUNT(*) FROM public.experiences) AS experience_count,
              (SELECT COUNT(*) FROM public.achievements) AS achievements_count,
              (SELECT COUNT(*) FROM public.certifications) AS certifications_count,
              (SELECT COUNT(*) FROM public.metrics) AS metrics_count,
              (SELECT COUNT(*) FROM public.contact_messages) AS messages_total,
              (SELECT COUNT(*) FROM public.contact_messages WHERE status = 'unread') AS messages_unread
          `),
          neonQuery<ActivityLogRow>(
            "SELECT * FROM public.activity_logs ORDER BY timestamp DESC LIMIT 5"
          ),
          neonQuery<RevisionRow>(
            "SELECT * FROM public.revisions ORDER BY timestamp DESC LIMIT 5"
          ),
        ]);

        if (aggRow) {
          const recentActivity = activityRows.map(mapActivityLogFromDb);
          const recentRevisions = revisionRows.map(mapRevisionFromDb);
          return {
            counts: {
              projectsTotal: Number(aggRow.projects_total || 0),
              projectsPublished: Number(aggRow.projects_published || 0),
              projectsDraft: Number(aggRow.projects_draft || 0),
              projectsArchived: Number(aggRow.projects_archived || 0),
              projectsFeatured: Number(aggRow.projects_featured || 0),
              skills: Number(aggRow.skills_count || 0),
              experience: Number(aggRow.experience_count || 0),
              achievements: Number(aggRow.achievements_count || 0),
              certifications: Number(aggRow.certifications_count || 0),
              metrics: Number(aggRow.metrics_count || 0),
              messagesTotal: Number(aggRow.messages_total || 0),
              messagesUnread: Number(aggRow.messages_unread || 0),
            },
            recentActivity,
            recentRevisions,
            lastUpdated: recentRevisions[0]?.timestamp?.toISOString() ?? null,
          };
        }
      } catch (error) {
        console.warn("[Neon] getAdminDashboardStats fallback:", error);
      }
    }

    const store = getStore();
    return {
      counts: {
        projectsTotal: store.projects.length,
        projectsPublished: store.projects.filter((p) => p.status === "published").length,
        projectsDraft: store.projects.filter((p) => p.status === "draft").length,
        projectsArchived: store.projects.filter((p) => p.status === "archived").length,
        projectsFeatured: store.projects.filter((p) => p.featured === true).length,
        skills: store.skills.length,
        experience: store.experience.length,
        achievements: store.achievements.length,
        certifications: store.certifications.length,
        metrics: store.metrics.length,
        messagesTotal: store.contactMessages.length,
        messagesUnread: store.contactMessages.filter((m) => m.status === "unread").length,
      },
      recentActivity: store.activityLogs.slice(0, 5),
      recentRevisions: store.revisions.slice(0, 5),
      lastUpdated: store.revisions[0]?.timestamp?.toISOString() ?? null,
    };
  }, "Failed to compile admin dashboard metrics");
}

// -----------------------------------------------------------------------------
// 1. PROFILE
// -----------------------------------------------------------------------------

export async function getAdminProfile(): Promise<ProfileDocument | null> {
  return withDatabaseErrorHandling(
    () => fetchAdminSingleton<ProfileRow, ProfileDocument>("profiles", mapProfileFromDb, () => getStore().profile || null),
    "Failed to retrieve profile"
  );
}

export async function updateAdminProfile(
  data: Partial<Omit<ProfileDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<ProfileDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminProfile()) || store.profile;
    const updated: ProfileDocument = {
      ...existing,
      ...data,
      id: existing.id || "profile_root",
      _id: existing._id || "profile_root",
      updatedAt: new Date(),
    };
    store.profile = updated;

    if (isNeonConfigured()) {
      await neonUpsert("profiles", { id: updated.id, ...mapProfileToDb(updated) });
    }
    invalidatePortfolioCache("profile");

    await recordRevision({
      contentType: "profile",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_profile",
      category: "content",
      status: "success",
      actor,
      details: { fields: Object.keys(data) },
    });

    return updated;
  }, "Failed to update developer profile");
}

// -----------------------------------------------------------------------------
// 2. HERO
// -----------------------------------------------------------------------------

export async function getAdminHero(): Promise<HeroDocument | null> {
  return withDatabaseErrorHandling(
    () => fetchAdminSingleton<HeroRow, HeroDocument>("heroes", mapHeroFromDb, () => getStore().hero || null),
    "Failed to retrieve hero section"
  );
}

export async function updateAdminHero(
  data: Partial<Omit<HeroDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<HeroDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminHero()) || store.hero;
    const updated: HeroDocument = {
      ...existing,
      ...data,
      id: existing.id || "hero_root",
      _id: existing._id || "hero_root",
      updatedAt: new Date(),
    };
    store.hero = updated;

    if (isNeonConfigured()) {
      await neonUpsert("heroes", { id: updated.id, ...mapHeroToDb(updated) });
    }
    invalidatePortfolioCache("hero");

    await recordRevision({
      contentType: "hero",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_hero",
      category: "content",
      status: "success",
      actor,
      details: { status: updated.status },
    });

    return updated;
  }, "Failed to update hero section");
}

// -----------------------------------------------------------------------------
// 3. ABOUT
// -----------------------------------------------------------------------------

export async function getAdminAbout(): Promise<AboutDocument | null> {
  return withDatabaseErrorHandling(
    () => fetchAdminSingleton<AboutRow, AboutDocument>("abouts", mapAboutFromDb, () => getStore().about || null),
    "Failed to retrieve about section"
  );
}

export async function updateAdminAbout(
  data: Partial<Omit<AboutDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<AboutDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminAbout()) || store.about;
    const updated: AboutDocument = {
      ...existing,
      ...data,
      id: existing.id || "about_root",
      _id: existing._id || "about_root",
      updatedAt: new Date(),
    };
    store.about = updated;

    if (isNeonConfigured()) {
      await neonUpsert("abouts", { id: updated.id, ...mapAboutToDb(updated) });
    }
    invalidatePortfolioCache("about");

    await recordRevision({
      contentType: "about",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_about",
      category: "content",
      status: "success",
      actor,
      details: { status: updated.status },
    });

    return updated;
  }, "Failed to update about section");
}

// -----------------------------------------------------------------------------
// 4. SKILLS
// -----------------------------------------------------------------------------

export async function getAdminSkills(category?: SkillDocument["category"]): Promise<SkillDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = category
          ? await neonQuery<SkillRow>(
              `SELECT * FROM public.skills WHERE category = $1 ORDER BY COALESCE("order", display_order, 0) ASC`,
              [category]
            )
          : await neonQuery<SkillRow>(
              `SELECT * FROM public.skills ORDER BY COALESCE("order", display_order, 0) ASC`
            );
        if (rows.length > 0) return rows.map(mapSkillFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminSkills error:", error);
      }
    }
    let items = [...getStore().skills];
    if (category) items = items.filter((s) => s.category === category);
    return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, "Failed to retrieve skills");
}

export async function createAdminSkill(
  data: Omit<SkillDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<SkillDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("skill");
    const now = new Date();
    const doc: SkillDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.skills.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("skills", { id, created_at: now.toISOString(), ...mapSkillToDb(doc) });
    }
    invalidatePortfolioCache("skills");

    await recordRevision({
      contentType: "skill",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_skill",
      category: "content",
      status: "success",
      actor,
      details: { name: doc.name, category: doc.category },
    });

    return doc;
  }, "Failed to create skill");
}

export async function updateAdminSkill(
  id: string,
  data: Partial<SkillDocument>,
  actor: string
): Promise<SkillDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<SkillRow, SkillDocument>("skills", id, mapSkillFromDb, store.skills);
    if (!existing) return null;

    const updated: SkillDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.skills.findIndex((s) => s.id === id || s._id === id);
    if (idx !== -1) store.skills[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("skills", "id", id, mapSkillToDb(updated));
    }
    invalidatePortfolioCache("skills");

    await recordRevision({
      contentType: "skill",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_skill",
      category: "content",
      status: "success",
      actor,
      details: { id, name: updated.name },
    });

    return updated;
  }, "Failed to update skill");
}

export async function deleteAdminSkill(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<SkillRow, SkillDocument>("skills", id, mapSkillFromDb, store.skills);
    if (!existing) return false;

    const idx = store.skills.findIndex((s) => s.id === id || s._id === id);
    if (idx !== -1) store.skills.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("skills", "id", id);
    }
    invalidatePortfolioCache("skills");

    await recordRevision({
      contentType: "skill",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_skill",
      category: "content",
      status: "success",
      actor,
      details: { id, name: existing.name },
    });

    return true;
  }, "Failed to delete skill");
}

// -----------------------------------------------------------------------------
// 4B. SKILL CATEGORIES & PAGE SETTINGS
// -----------------------------------------------------------------------------

export async function getAdminSkillCategories(): Promise<SkillCategoryDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<SkillCategoryRow>(
          "SELECT * FROM public.skill_categories ORDER BY display_order ASC"
        );
        if (rows.length > 0) return rows.map(mapSkillCategoryFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminSkillCategories error:", error);
      }
    }
    const store = getStore();
    const categories =
      store.skillCategories && store.skillCategories.length > 0
        ? store.skillCategories
        : DEFAULT_SKILL_CATEGORIES;
    return [...categories].sort(
      (a, b) => (a.display_order ?? a.order ?? 0) - (b.display_order ?? b.order ?? 0)
    );
  }, "Failed to retrieve skill categories");
}

export async function createAdminSkillCategory(
  data: Omit<SkillCategoryDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<SkillCategoryDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    if (!store.skillCategories) store.skillCategories = [...DEFAULT_SKILL_CATEGORIES];
    const id = generateId("cat");
    const now = new Date();
    const order = data.display_order ?? data.order ?? store.skillCategories.length + 1;
    const doc: SkillCategoryDocument = {
      ...data,
      id,
      _id: id,
      display_order: order,
      order,
      createdAt: now,
      updatedAt: now,
    };
    store.skillCategories.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("skill_categories", {
        id,
        created_at: now.toISOString(),
        ...mapSkillCategoryToDb(doc),
      });
    }
    invalidatePortfolioCache("skill-categories", "skills");

    await recordRevision({
      contentType: "skill" as any,
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_skill" as any,
      category: "content",
      status: "success",
      actor,
      details: { name: doc.name, type: "category" },
    });

    return doc;
  }, "Failed to create skill category");
}

export async function updateAdminSkillCategory(
  id: string,
  data: Partial<SkillCategoryDocument>,
  actor: string
): Promise<SkillCategoryDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    if (!store.skillCategories) store.skillCategories = [...DEFAULT_SKILL_CATEGORIES];
    const existing = await fetchAdminById<SkillCategoryRow, SkillCategoryDocument>(
      "skill_categories",
      id,
      mapSkillCategoryFromDb,
      store.skillCategories
    );
    if (!existing) return null;

    const previousName = existing.name;
    const order = data.display_order ?? data.order ?? existing.display_order;
    const updated: SkillCategoryDocument = {
      ...existing,
      ...data,
      display_order: order,
      order,
      updatedAt: new Date(),
    };

    const idx = store.skillCategories.findIndex((c) => c.id === id || c._id === id);
    if (idx !== -1) store.skillCategories[idx] = updated;

    if (data.name && data.name !== previousName) {
      for (const skill of store.skills) {
        if (skill.category === previousName) skill.category = data.name;
      }
    }

    if (isNeonConfigured()) {
      await neonUpdateBy("skill_categories", "id", id, mapSkillCategoryToDb(updated));
      if (data.name && data.name !== previousName) {
        await neonUpdateBy("skills", "category", previousName, { category: data.name });
      }
    }
    invalidatePortfolioCache("skill-categories", "skills");

    await recordRevision({
      contentType: "skill" as any,
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_skill" as any,
      category: "content",
      status: "success",
      actor,
      details: { id, name: updated.name, type: "category" },
    });

    return updated;
  }, "Failed to update skill category");
}

export async function deleteAdminSkillCategory(
  id: string,
  actor: string
): Promise<{ success: boolean; error?: string }> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    if (!store.skillCategories) store.skillCategories = [...DEFAULT_SKILL_CATEGORIES];
    const existing = await fetchAdminById<SkillCategoryRow, SkillCategoryDocument>(
      "skill_categories",
      id,
      mapSkillCategoryFromDb,
      store.skillCategories
    );
    if (!existing) return { success: false, error: "Category not found" };

    const allSkills = await getAdminSkills();
    const skillsInCategory = allSkills.filter(
      (s) => s.category === existing.name && s.status !== "archived"
    );
    if (skillsInCategory.length > 0) {
      return {
        success: false,
        error: `Cannot delete category "${existing.name}" because ${skillsInCategory.length} active skill(s) belong to it. Reassign or archive those skills first, or disable the category instead.`,
      };
    }

    const idx = store.skillCategories.findIndex((c) => c.id === id || c._id === id);
    if (idx !== -1) store.skillCategories.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("skill_categories", "id", id);
    }
    invalidatePortfolioCache("skill-categories", "skills");

    await recordRevision({
      contentType: "skill" as any,
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_skill" as any,
      category: "content",
      status: "success",
      actor,
      details: { id, name: existing.name, type: "category" },
    });

    return { success: true };
  }, "Failed to delete skill category");
}

export async function updateSkillsPageSettings(
  settings: Partial<SkillsPageSettings>,
  actor: string
): Promise<SkillsPageSettings> {
  return withDatabaseErrorHandling(async () => {
    const existingSite = await getAdminSiteContent();
    const current = existingSite?.skillsPageSettings || DEFAULT_SKILLS_PAGE_SETTINGS;
    const merged: SkillsPageSettings = {
      ...current,
      ...settings,
      metrics: settings.metrics || current.metrics,
      approachBanner: {
        ...current.approachBanner,
        ...(settings.approachBanner || {}),
      },
    };

    const store = getStore();
    store.siteContent.skillsPageSettings = merged;

    if (isNeonConfigured()) {
      await neonUpdateBy("site_content", "id", existingSite?.id || store.siteContent.id || "site_content_root", {
        skills_page_settings: merged,
        updated_at: new Date().toISOString(),
      });
    }
    invalidatePortfolioCache("site-content");

    await logAdminActivity({
      event: "update_skills_page_settings" as any,
      category: "content",
      status: "success",
      actor,
      details: { orbitEnabled: merged.orbitEnabled, orbitSpeed: merged.orbitSpeed },
    });

    return merged;
  }, "Failed to update skills page settings");
}

// -----------------------------------------------------------------------------
// 5. EXPERIENCE
// -----------------------------------------------------------------------------

export async function getAdminExperience(): Promise<ExperienceDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<ExperienceRow>(
          "SELECT * FROM public.experiences ORDER BY start_date DESC, created_at DESC"
        );
        if (rows.length > 0) return rows.map(mapExperienceFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminExperience error:", error);
      }
    }
    return [...getStore().experience].sort((a, b) => {
      const timeA = parseDateForSort(a.startDate);
      const timeB = parseDateForSort(b.startDate);
      if (timeB !== timeA) return timeB - timeA;
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }, "Failed to retrieve experience entries");
}

export async function createAdminExperience(
  data: Omit<ExperienceDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<ExperienceDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("exp");
    const now = new Date();
    const doc: ExperienceDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.experience.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("experiences", {
        id,
        created_at: now.toISOString(),
        ...mapExperienceToDb(doc),
      });
    }
    invalidatePortfolioCache("experience");

    await recordRevision({
      contentType: "experience",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_experience",
      category: "content",
      status: "success",
      actor,
      details: { role: doc.role, company: doc.company },
    });

    return doc;
  }, "Failed to create experience record");
}

export async function updateAdminExperience(
  id: string,
  data: Partial<ExperienceDocument>,
  actor: string
): Promise<ExperienceDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ExperienceRow, ExperienceDocument>(
      "experiences",
      id,
      mapExperienceFromDb,
      store.experience
    );
    if (!existing) return null;

    const updated: ExperienceDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.experience.findIndex((e) => e.id === id || e._id === id);
    if (idx !== -1) store.experience[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("experiences", "id", id, mapExperienceToDb(updated));
    }
    invalidatePortfolioCache("experience");

    await recordRevision({
      contentType: "experience",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_experience",
      category: "content",
      status: "success",
      actor,
      details: { id, company: updated.company },
    });

    return updated;
  }, "Failed to update experience record");
}

export async function deleteAdminExperience(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ExperienceRow, ExperienceDocument>(
      "experiences",
      id,
      mapExperienceFromDb,
      store.experience
    );
    if (!existing) return false;

    const idx = store.experience.findIndex((e) => e.id === id || e._id === id);
    if (idx !== -1) store.experience.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("experiences", "id", id);
    }
    invalidatePortfolioCache("experience");

    await recordRevision({
      contentType: "experience",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_experience",
      category: "content",
      status: "success",
      actor,
      details: { id, company: existing.company },
    });

    return true;
  }, "Failed to delete experience record");
}

// -----------------------------------------------------------------------------
// 6. PROJECTS
// -----------------------------------------------------------------------------

export async function getAdminProjects(options?: {
  status?: ContentStatus;
  featuredOnly?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedResult<ProjectDocument>> {
  return withDatabaseErrorHandling(async () => {
    const { page, limit, skip } = sanitizePagination(options);
    if (isNeonConfigured()) {
      try {
        const where: string[] = [];
        const params: unknown[] = [];

        if (options?.status) {
          params.push(options.status);
          where.push(`status = $${params.length}`);
        }
        if (options?.featuredOnly) {
          where.push("featured = true");
        }
        if (options?.search) {
          params.push(`%${options.search}%`);
          where.push(
            `(title ILIKE $${params.length} OR short_description ILIKE $${params.length})`
          );
        }

        const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
        const countRow = await neonQueryOne<{ count: string }>(
          `SELECT COUNT(*) AS count FROM public.projects ${whereSql}`,
          params
        );
        const total = Number(countRow?.count || 0);

        const listParams = [...params, limit, skip];
        const rows = await neonQuery<ProjectRow>(
          `SELECT * FROM public.projects ${whereSql} ORDER BY COALESCE("order", display_order, 0) ASC LIMIT $${
            params.length + 1
          } OFFSET $${params.length + 2}`,
          listParams
        );

        return {
          items: rows.map(mapProjectFromDb),
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        };
      } catch (error) {
        console.warn("[Neon] getAdminProjects error:", error);
      }
    }

    const store = getStore();
    let filtered = [...store.projects];
    if (options?.status) filtered = filtered.filter((p) => p.status === options.status);
    if (options?.featuredOnly) filtered = filtered.filter((p) => p.featured === true);
    if (options?.search) {
      const q = options.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.shortDescription && p.shortDescription.toLowerCase().includes(q)) ||
          (p.fullDescription && p.fullDescription.toLowerCase().includes(q))
      );
    }
    filtered.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const total = filtered.length;
    return {
      items: filtered.slice(skip, skip + limit),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }, "Failed to retrieve projects");
}

export async function getAdminProjectById(id: string): Promise<ProjectDocument | null> {
  return withDatabaseErrorHandling(
    () => fetchAdminById<ProjectRow, ProjectDocument>("projects", id, mapProjectFromDb, getStore().projects),
    "Failed to retrieve project details"
  );
}

export async function createAdminProject(
  data: Omit<ProjectDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<ProjectDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("proj");
    const now = new Date();
    const doc: ProjectDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.projects.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("projects", {
        id,
        created_at: now.toISOString(),
        ...mapProjectToDb(doc),
      });
    }
    invalidatePortfolioCache("projects");

    await recordRevision({
      contentType: "project",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_project",
      category: "content",
      status: "success",
      actor,
      details: { title: doc.title, slug: doc.slug },
    });

    return doc;
  }, "Failed to create project case study");
}

export async function updateAdminProject(
  id: string,
  data: Partial<ProjectDocument>,
  actor: string
): Promise<ProjectDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ProjectRow, ProjectDocument>(
      "projects",
      id,
      mapProjectFromDb,
      store.projects
    );
    if (!existing) return null;

    const updated: ProjectDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.projects.findIndex((p) => p.id === id || p._id === id);
    if (idx !== -1) store.projects[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("projects", "id", id, mapProjectToDb(updated));
    }
    invalidatePortfolioCache("projects");

    await recordRevision({
      contentType: "project",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_project",
      category: "content",
      status: "success",
      actor,
      details: { id, title: updated.title },
    });

    return updated;
  }, "Failed to update project case study");
}

export async function deleteAdminProject(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ProjectRow, ProjectDocument>(
      "projects",
      id,
      mapProjectFromDb,
      store.projects
    );
    if (!existing) return false;

    const idx = store.projects.findIndex((p) => p.id === id || p._id === id);
    if (idx !== -1) store.projects.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("projects", "id", id);
    }
    invalidatePortfolioCache("projects");

    await recordRevision({
      contentType: "project",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_project",
      category: "content",
      status: "success",
      actor,
      details: { id, title: existing.title },
    });

    return true;
  }, "Failed to delete project case study");
}

// -----------------------------------------------------------------------------
// 7. ACHIEVEMENTS
// -----------------------------------------------------------------------------

export async function getAdminAchievements(): Promise<AchievementDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<AchievementRow>(
          `SELECT * FROM public.achievements ORDER BY COALESCE("order", display_order, 0) ASC`
        );
        if (rows.length > 0) return rows.map(mapAchievementFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminAchievements error:", error);
      }
    }
    return [...getStore().achievements].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, "Failed to retrieve achievements");
}

export async function createAdminAchievement(
  data: Omit<AchievementDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<AchievementDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("ach");
    const now = new Date();
    const doc: AchievementDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.achievements.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("achievements", {
        id,
        created_at: now.toISOString(),
        ...mapAchievementToDb(doc),
      });
    }
    invalidatePortfolioCache("achievements");

    await recordRevision({
      contentType: "achievement",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_achievement",
      category: "content",
      status: "success",
      actor,
      details: { title: doc.title },
    });

    return doc;
  }, "Failed to create achievement record");
}

export async function updateAdminAchievement(
  id: string,
  data: Partial<AchievementDocument>,
  actor: string
): Promise<AchievementDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<AchievementRow, AchievementDocument>(
      "achievements",
      id,
      mapAchievementFromDb,
      store.achievements
    );
    if (!existing) return null;

    const updated: AchievementDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.achievements.findIndex((a) => a.id === id || a._id === id);
    if (idx !== -1) store.achievements[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("achievements", "id", id, mapAchievementToDb(updated));
    }
    invalidatePortfolioCache("achievements");

    await recordRevision({
      contentType: "achievement",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_achievement",
      category: "content",
      status: "success",
      actor,
      details: { id, title: updated.title },
    });

    return updated;
  }, "Failed to update achievement record");
}

export async function deleteAdminAchievement(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<AchievementRow, AchievementDocument>(
      "achievements",
      id,
      mapAchievementFromDb,
      store.achievements
    );
    if (!existing) return false;

    const idx = store.achievements.findIndex((a) => a.id === id || a._id === id);
    if (idx !== -1) store.achievements.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("achievements", "id", id);
    }
    invalidatePortfolioCache("achievements");

    await recordRevision({
      contentType: "achievement",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_achievement",
      category: "content",
      status: "success",
      actor,
      details: { id, title: existing.title },
    });

    return true;
  }, "Failed to delete achievement record");
}

// -----------------------------------------------------------------------------
// 8. CERTIFICATIONS
// -----------------------------------------------------------------------------

export async function getAdminCertifications(): Promise<CertificationDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<CertificationRow>(
          "SELECT * FROM public.certifications ORDER BY issue_date DESC NULLS LAST, created_at DESC"
        );
        if (rows.length > 0) return rows.map(mapCertificationFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminCertifications error:", error);
      }
    }
    return [...getStore().certifications].sort((a, b) => {
      const dateA = parseDateForSort(a.issueDate || a.date);
      const dateB = parseDateForSort(b.issueDate || b.date);
      if (dateB !== dateA) return dateB - dateA;
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeB - timeA;
    });
  }, "Failed to retrieve certifications");
}

export async function createAdminCertification(
  data: Omit<CertificationDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<CertificationDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("cert");
    const now = new Date();
    const doc: CertificationDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.certifications.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("certifications", {
        id,
        created_at: now.toISOString(),
        ...mapCertificationToDb(doc),
      });
    }
    invalidatePortfolioCache("certifications");

    await recordRevision({
      contentType: "certification",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_certification",
      category: "content",
      status: "success",
      actor,
      details: { name: doc.name },
    });

    return doc;
  }, "Failed to create certification record");
}

export async function updateAdminCertification(
  id: string,
  data: Partial<CertificationDocument>,
  actor: string
): Promise<CertificationDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<CertificationRow, CertificationDocument>(
      "certifications",
      id,
      mapCertificationFromDb,
      store.certifications
    );
    if (!existing) return null;

    const updated: CertificationDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.certifications.findIndex((c) => c.id === id || c._id === id);
    if (idx !== -1) store.certifications[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("certifications", "id", id, mapCertificationToDb(updated));
    }
    invalidatePortfolioCache("certifications");

    await recordRevision({
      contentType: "certification",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_certification",
      category: "content",
      status: "success",
      actor,
      details: { id, name: updated.name },
    });

    return updated;
  }, "Failed to update certification record");
}

export async function deleteAdminCertification(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<CertificationRow, CertificationDocument>(
      "certifications",
      id,
      mapCertificationFromDb,
      store.certifications
    );
    if (!existing) return false;

    const idx = store.certifications.findIndex((c) => c.id === id || c._id === id);
    if (idx !== -1) store.certifications.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("certifications", "id", id);
    }
    invalidatePortfolioCache("certifications");

    await recordRevision({
      contentType: "certification",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_certification",
      category: "content",
      status: "success",
      actor,
      details: { id, name: existing.name },
    });

    return true;
  }, "Failed to delete certification record");
}

// -----------------------------------------------------------------------------
// 9. METRICS
// -----------------------------------------------------------------------------

export async function getAdminMetrics(): Promise<MetricDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<MetricRow>(
          `SELECT * FROM public.metrics ORDER BY COALESCE("order", display_order, 0) ASC`
        );
        if (rows.length > 0) return rows.map(mapMetricFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminMetrics error:", error);
      }
    }
    return [...getStore().metrics].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, "Failed to retrieve metrics");
}

export async function createAdminMetric(
  data: Omit<MetricDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<MetricDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("met");
    const now = new Date();
    const doc: MetricDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.metrics.push(doc);

    if (isNeonConfigured()) {
      await neonInsert("metrics", { id, created_at: now.toISOString(), ...mapMetricToDb(doc) });
    }
    invalidatePortfolioCache("metrics");

    await recordRevision({
      contentType: "metric",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "create_metric",
      category: "content",
      status: "success",
      actor,
      details: { label: doc.label, value: doc.value },
    });

    return doc;
  }, "Failed to create metric");
}

export async function updateAdminMetric(
  id: string,
  data: Partial<MetricDocument>,
  actor: string
): Promise<MetricDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<MetricRow, MetricDocument>(
      "metrics",
      id,
      mapMetricFromDb,
      store.metrics
    );
    if (!existing) return null;

    const updated: MetricDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.metrics.findIndex((m) => m.id === id || m._id === id);
    if (idx !== -1) store.metrics[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("metrics", "id", id, mapMetricToDb(updated));
    }
    invalidatePortfolioCache("metrics");

    await recordRevision({
      contentType: "metric",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_metric",
      category: "content",
      status: "success",
      actor,
      details: { id, label: updated.label },
    });

    return updated;
  }, "Failed to update metric");
}

export async function deleteAdminMetric(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<MetricRow, MetricDocument>(
      "metrics",
      id,
      mapMetricFromDb,
      store.metrics
    );
    if (!existing) return false;

    const idx = store.metrics.findIndex((m) => m.id === id || m._id === id);
    if (idx !== -1) store.metrics.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("metrics", "id", id);
    }
    invalidatePortfolioCache("metrics");

    await recordRevision({
      contentType: "metric",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_metric",
      category: "content",
      status: "success",
      actor,
      details: { id, label: existing.label },
    });

    return true;
  }, "Failed to delete metric");
}

// -----------------------------------------------------------------------------
// 10. CONTACT SETTINGS
// -----------------------------------------------------------------------------

export async function getAdminContactSettings(): Promise<ContactSettingsDocument | null> {
  return withDatabaseErrorHandling(
    () =>
      fetchAdminSingleton<ContactSettingsRow, ContactSettingsDocument>(
        "contact_settings",
        mapContactSettingsFromDb,
        () => getStore().contactSettings || null
      ),
    "Failed to retrieve contact settings"
  );
}

export async function updateAdminContactSettings(
  data: Partial<Omit<ContactSettingsDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<ContactSettingsDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminContactSettings()) || store.contactSettings;
    const updated: ContactSettingsDocument = {
      ...existing,
      ...data,
      id: existing.id || "contact_settings_root",
      _id: existing._id || "contact_settings_root",
      updatedAt: new Date(),
    };
    store.contactSettings = updated;

    if (isNeonConfigured()) {
      await neonUpsert("contact_settings", {
        id: updated.id,
        ...mapContactSettingsToDb(updated),
      });
    }
    invalidatePortfolioCache("contact-settings");

    await recordRevision({
      contentType: "contact_settings",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_contact_settings",
      category: "content",
      status: "success",
      actor,
      details: { email: updated.email },
    });

    return updated;
  }, "Failed to update contact settings");
}

// -----------------------------------------------------------------------------
// 11. RESUMES
// -----------------------------------------------------------------------------

export async function getAdminResumes(): Promise<ResumeMetadataDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<ResumeRow>(
          "SELECT * FROM public.resumes ORDER BY uploaded_at DESC NULLS LAST, created_at DESC"
        );
        if (rows.length > 0) return rows.map(mapResumeFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminResumes error:", error);
      }
    }
    return [...getStore().resumes].sort(
      (a, b) => new Date(b.uploadTimestamp).getTime() - new Date(a.uploadTimestamp).getTime()
    );
  }, "Failed to retrieve resumes");
}

export async function createAdminResume(
  data: Omit<ResumeMetadataDocument, "_id" | "id" | "createdAt" | "updatedAt" | "uploadTimestamp"> & {
    uploadTimestamp?: Date;
  },
  actor: string
): Promise<ResumeMetadataDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("res");
    const now = new Date();

    if (data.active) {
      store.resumes.forEach((r) => {
        r.active = false;
      });
      if (isNeonConfigured()) {
        await neonQuery("UPDATE public.resumes SET active = false WHERE id <> $1", [id]);
      }
    }

    const doc: ResumeMetadataDocument = {
      ...data,
      id,
      _id: id,
      uploadTimestamp: data.uploadTimestamp || now,
      createdAt: now,
      updatedAt: now,
    };
    store.resumes.unshift(doc);

    if (isNeonConfigured()) {
      await neonInsert("resumes", { id, created_at: now.toISOString(), ...mapResumeToDb(doc) });
    }
    invalidatePortfolioCache("resumes");

    await recordRevision({
      contentType: "resume",
      contentId: id,
      action: "create",
      newState: doc as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "upload_resume",
      category: "content",
      status: "success",
      actor,
      details: { filename: doc.filename, version: doc.version },
    });

    return doc;
  }, "Failed to create resume record");
}

export async function updateAdminResume(
  id: string,
  data: Partial<ResumeMetadataDocument>,
  actor: string
): Promise<ResumeMetadataDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ResumeRow, ResumeMetadataDocument>(
      "resumes",
      id,
      mapResumeFromDb,
      store.resumes
    );
    if (!existing) return null;

    if (data.active) {
      store.resumes.forEach((r) => {
        if (r.id !== id && r._id !== id) r.active = false;
      });
      if (isNeonConfigured()) {
        await neonQuery("UPDATE public.resumes SET active = false WHERE id <> $1", [id]);
      }
    }

    const updated: ResumeMetadataDocument = { ...existing, ...data, updatedAt: new Date() };
    const idx = store.resumes.findIndex((r) => r.id === id || r._id === id);
    if (idx !== -1) store.resumes[idx] = updated;

    if (isNeonConfigured()) {
      await neonUpdateBy("resumes", "id", id, mapResumeToDb(updated));
    }
    invalidatePortfolioCache("resumes");

    await recordRevision({
      contentType: "resume",
      contentId: id,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_resume",
      category: "content",
      status: "success",
      actor,
      details: { id, version: updated.version },
    });

    return updated;
  }, "Failed to update resume record");
}

export async function deleteAdminResume(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ResumeRow, ResumeMetadataDocument>(
      "resumes",
      id,
      mapResumeFromDb,
      store.resumes
    );
    if (!existing) return false;

    if (existing.storageUrl) {
      try {
        await deleteBlob(existing.storageUrl);
      } catch (err) {
        console.error("Failed to delete blob from storage:", err);
      }
    }

    const idx = store.resumes.findIndex((r) => r.id === id || r._id === id);
    if (idx !== -1) store.resumes.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("resumes", "id", id);
    }
    invalidatePortfolioCache("resumes");

    await recordRevision({
      contentType: "resume",
      contentId: id,
      action: "delete",
      previousState: existing as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "delete_resume",
      category: "content",
      status: "success",
      actor,
      details: { id, filename: existing.filename },
    });

    return true;
  }, "Failed to delete resume record");
}

// -----------------------------------------------------------------------------
// 12. MEDIA
// -----------------------------------------------------------------------------

export async function getAdminMedia(): Promise<MediaMetadataDocument[]> {
  return withDatabaseErrorHandling(async () => {
    if (isNeonConfigured()) {
      try {
        const rows = await neonQuery<MediaRow>(
          "SELECT * FROM public.media ORDER BY created_at DESC"
        );
        if (rows.length > 0) return rows.map(mapMediaFromDb);
      } catch (error) {
        console.warn("[Neon] getAdminMedia error:", error);
      }
    }
    return [...getStore().media];
  }, "Failed to retrieve media assets");
}

export async function createAdminMedia(
  data: Omit<MediaMetadataDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<MediaMetadataDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const id = generateId("med");
    const now = new Date();
    const doc: MediaMetadataDocument = { ...data, id, _id: id, createdAt: now, updatedAt: now };
    store.media.unshift(doc);

    if (isNeonConfigured()) {
      await neonInsert("media", { id, created_at: now.toISOString(), ...mapMediaToDb(doc) });
    }

    await logAdminActivity({
      event: "upload_media",
      category: "media",
      status: "success",
      actor,
      details: { id, filename: doc.filename, mimeType: doc.mimeType },
    });

    return doc;
  }, "Failed to create media metadata");
}

export async function createAdminMediaWithAssociation(
  data: Omit<MediaMetadataDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<MediaMetadataDocument> {
  return createAdminMedia(data, actor);
}

export async function deleteAdminMedia(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<MediaRow, MediaMetadataDocument>(
      "media",
      id,
      mapMediaFromDb,
      store.media
    );
    if (!existing) return false;

    if (existing.storageKey) {
      try {
        await deleteBlob(existing.storageKey);
      } catch (err) {
        console.error("Failed to delete blob from Vercel storage:", err);
      }
    }

    const idx = store.media.findIndex((m) => m.id === id || m._id === id);
    if (idx !== -1) store.media.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("media", "id", id);
    }

    await logAdminActivity({
      event: "delete_media",
      category: "media",
      status: "success",
      actor,
      details: { id, filename: existing.filename },
    });

    return true;
  }, "Failed to delete media asset");
}

// -----------------------------------------------------------------------------
// 13. SEO METADATA
// -----------------------------------------------------------------------------

export async function getAdminSeo(): Promise<SeoMetadataDocument | null> {
  return withDatabaseErrorHandling(
    () => fetchAdminSingleton<SeoRow, SeoMetadataDocument>("seo", mapSeoFromDb, () => getStore().seo || null),
    "Failed to retrieve SEO metadata"
  );
}

export async function updateAdminSeo(
  data: Partial<Omit<SeoMetadataDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<SeoMetadataDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminSeo()) || store.seo;
    const updated: SeoMetadataDocument = {
      ...existing,
      ...data,
      id: existing.id || "seo_root",
      _id: existing._id || "seo_root",
      updatedAt: new Date(),
    };
    store.seo = updated;

    if (isNeonConfigured()) {
      await neonUpsert("seo", { id: updated.id, ...mapSeoToDb(updated) });
    }
    invalidatePortfolioCache("seo");

    await recordRevision({
      contentType: "seo",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_seo",
      category: "content",
      status: "success",
      actor,
      details: { title: updated.title },
    });

    return updated;
  }, "Failed to update SEO metadata");
}

// -----------------------------------------------------------------------------
// 14. SITE CONTENT & SECTION CONFIGURATION
// -----------------------------------------------------------------------------

export async function getAdminSiteContent(): Promise<SiteContentDocument | null> {
  return withDatabaseErrorHandling(
    () =>
      fetchAdminSingleton<SiteContentRow, SiteContentDocument>(
        "site_content",
        mapSiteContentFromDb,
        () => getStore().siteContent || null
      ),
    "Failed to retrieve site content elements"
  );
}

export async function updateAdminSiteContent(
  data: Omit<SiteContentDocument, "_id" | "id" | "createdAt" | "updatedAt">,
  actor: string
): Promise<SiteContentDocument> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = (await getAdminSiteContent()) || store.siteContent;
    const now = new Date();
    const updated: SiteContentDocument = {
      ...existing,
      ...data,
      id: existing?.id || "site_content_root",
      _id: existing?._id || "site_content_root",
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    store.siteContent = updated;

    if (isNeonConfigured()) {
      await neonUpsert("site_content", { id: updated.id, ...mapSiteContentToDb(updated) });
    }
    invalidatePortfolioCache("site-content");

    await recordRevision({
      contentType: "site_content",
      contentId: updated.id!,
      action: "update",
      previousState: existing as unknown as Record<string, unknown>,
      newState: data as unknown as Record<string, unknown>,
      actor,
    });
    await logAdminActivity({
      event: "update_site_content",
      category: "content",
      status: "success",
      actor,
      details: { fields: Object.keys(data) },
    });

    return updated;
  }, "Failed to update site content");
}

async function updateSiteContentSection(
  patch: Partial<Omit<SiteContentDocument, "_id" | "id" | "createdAt" | "updatedAt">>,
  actor: string
): Promise<SiteContentDocument> {
  const current = await getAdminSiteContent();
  return updateAdminSiteContent(
    {
      footerText:
        current?.footerText || "Designed & engineered with Next.js 15, React 19, and PostgreSQL.",
      copyright:
        current?.copyright || `© ${new Date().getFullYear()} Siddharth Varpe. All rights reserved.`,
      globalCta: current?.globalCta || {
        headline: "Have an architectural challenge or founding opportunity?",
        subheadline: "Let's connect and discuss building resilient systems together.",
        buttonLabel: "Initiate Conversation",
        buttonDestination: "#contact",
      },
      loadingMessage: current?.loadingMessage,
      emptyStateMessage: current?.emptyStateMessage,
      notFoundMessage: current?.notFoundMessage,
      pageHeroes: current?.pageHeroes || DEFAULT_PAGE_HEROES,
      featuredSection: current?.featuredSection || DEFAULT_FEATURED_SECTION,
      technicalTaxonomy: current?.technicalTaxonomy || DEFAULT_TECHNICAL_TAXONOMY,
      distinctionsSection: current?.distinctionsSection || DEFAULT_DISTINCTIONS_SECTION,
      opportunitiesSection: current?.opportunitiesSection || DEFAULT_OPPORTUNITIES_SECTION,
      footerSection: current?.footerSection || DEFAULT_FOOTER_SECTION,
      aboutSection: current?.aboutSection || DEFAULT_ABOUT_SECTION,
      skillsPageSettings: current?.skillsPageSettings || DEFAULT_SKILLS_PAGE_SETTINGS,
      ...patch,
    },
    actor
  );
}

export async function getAdminPageHeroes(): Promise<Record<string, PageHeroConfig>> {
  const siteContent = await getAdminSiteContent();
  return { ...DEFAULT_PAGE_HEROES, ...(siteContent?.pageHeroes || {}) };
}

export async function updateAdminPageHero(
  pageKey: string,
  heroConfig: PageHeroConfig,
  actor: string
): Promise<PageHeroConfig> {
  return withDatabaseErrorHandling(async () => {
    const siteContent = await getAdminSiteContent();
    const updatedHeroes = {
      ...(siteContent?.pageHeroes || DEFAULT_PAGE_HEROES),
      [pageKey]: { ...heroConfig, pageKey },
    };
    await updateSiteContentSection({ pageHeroes: updatedHeroes }, actor);
    return updatedHeroes[pageKey];
  }, `Failed to update page hero for ${pageKey}`);
}

export async function getAdminFeaturedSection(): Promise<FeaturedSectionConfig> {
  const siteContent = await getAdminSiteContent();
  return siteContent?.featuredSection || DEFAULT_FEATURED_SECTION;
}

export async function updateAdminFeaturedSection(
  featuredConfig: FeaturedSectionConfig,
  actor: string
): Promise<FeaturedSectionConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ featuredSection: featuredConfig }, actor);
    await logAdminActivity({
      event: "update_featured_section",
      category: "content",
      status: "success",
      actor,
      details: { enabled: featuredConfig.enabled, itemCount: featuredConfig.items.length },
    });
    return featuredConfig;
  }, "Failed to update Featured Highlights section");
}

export async function getAdminTechnicalTaxonomy(): Promise<TechnicalTaxonomyConfig> {
  const siteContent = await getAdminSiteContent();
  return siteContent?.technicalTaxonomy || DEFAULT_TECHNICAL_TAXONOMY;
}

export async function updateAdminTechnicalTaxonomy(
  taxonomyConfig: TechnicalTaxonomyConfig,
  actor: string
): Promise<TechnicalTaxonomyConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ technicalTaxonomy: taxonomyConfig }, actor);
    await logAdminActivity({
      event: "update_technical_taxonomy",
      category: "content",
      status: "success",
      actor,
      details: { enabled: taxonomyConfig.enabled, skillCount: taxonomyConfig.skills.length },
    });
    return taxonomyConfig;
  }, "Failed to update Technical Taxonomy section");
}

export async function getAdminDistinctionsSection(): Promise<DistinctionsSectionConfig> {
  const siteContent = await getAdminSiteContent();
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

export async function updateAdminDistinctionsSection(
  distinctionsConfig: DistinctionsSectionConfig,
  actor: string
): Promise<DistinctionsSectionConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ distinctionsSection: distinctionsConfig }, actor);
    await logAdminActivity({
      event: "update_distinctions_section",
      category: "content",
      status: "success",
      actor,
      details: { enabled: distinctionsConfig.enabled, eyebrow: distinctionsConfig.eyebrow },
    });
    return distinctionsConfig;
  }, "Failed to update Verified Distinctions section");
}

export async function getAdminOpportunitiesSection(): Promise<OpportunitiesSectionConfig> {
  const siteContent = await getAdminSiteContent();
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

export async function updateAdminOpportunitiesSection(
  opportunitiesConfig: OpportunitiesSectionConfig,
  actor: string
): Promise<OpportunitiesSectionConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ opportunitiesSection: opportunitiesConfig }, actor);
    await logAdminActivity({
      event: "update_opportunities_section",
      category: "content",
      status: "success",
      actor,
      details: { enabled: opportunitiesConfig.enabled, eyebrow: opportunitiesConfig.eyebrow },
    });
    return opportunitiesConfig;
  }, "Failed to update Open For Opportunities section");
}

export async function getAdminFooterSection(): Promise<FooterSectionConfig> {
  const siteContent = await getAdminSiteContent();
  if (siteContent?.footerSection) {
    return {
      ...DEFAULT_FOOTER_SECTION,
      ...siteContent.footerSection,
      metrics: {
        ...DEFAULT_FOOTER_SECTION.metrics,
        ...(siteContent.footerSection.metrics || {}),
      },
      connect: {
        ...DEFAULT_FOOTER_SECTION.connect,
        ...(siteContent.footerSection.connect || {}),
      },
      artwork: {
        ...DEFAULT_FOOTER_SECTION.artwork,
        ...(siteContent.footerSection.artwork || {}),
      },
      bottomBar: {
        ...DEFAULT_FOOTER_SECTION.bottomBar,
        ...(siteContent.footerSection.bottomBar || {}),
      },
    };
  }
  return DEFAULT_FOOTER_SECTION;
}

export async function updateAdminFooterSection(
  footerConfig: FooterSectionConfig,
  actor: string
): Promise<FooterSectionConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ footerSection: footerConfig }, actor);
    await logAdminActivity({
      event: "update_footer_section",
      category: "content",
      status: "success",
      actor,
      details: { enabled: footerConfig.enabled, title: footerConfig.title },
    });
    return footerConfig;
  }, "Failed to update Footer section");
}

export async function getAdminAboutSection(): Promise<AboutSectionConfig> {
  const siteContent = await getAdminSiteContent();
  if (siteContent?.aboutSection) {
    return {
      ...DEFAULT_ABOUT_SECTION,
      ...siteContent.aboutSection,
      contextBadge: {
        ...DEFAULT_ABOUT_SECTION.contextBadge,
        ...(siteContent.aboutSection.contextBadge || {}),
      },
      personalDetails: {
        ...DEFAULT_ABOUT_SECTION.personalDetails,
        ...(siteContent.aboutSection.personalDetails || {}),
      },
      actions: {
        ...DEFAULT_ABOUT_SECTION.actions,
        ...(siteContent.aboutSection.actions || {}),
      },
      backgroundSection: {
        ...DEFAULT_ABOUT_SECTION.backgroundSection,
        ...(siteContent.aboutSection.backgroundSection || {}),
      },
      closingVisual: {
        ...DEFAULT_ABOUT_SECTION.closingVisual,
        ...(siteContent.aboutSection.closingVisual || {}),
      },
      metrics:
        siteContent.aboutSection.metrics && siteContent.aboutSection.metrics.length > 0
          ? siteContent.aboutSection.metrics
          : DEFAULT_ABOUT_SECTION.metrics,
      timeline:
        siteContent.aboutSection.timeline && siteContent.aboutSection.timeline.length > 0
          ? siteContent.aboutSection.timeline
          : DEFAULT_ABOUT_SECTION.timeline,
      pillars:
        siteContent.aboutSection.pillars && siteContent.aboutSection.pillars.length > 0
          ? siteContent.aboutSection.pillars
          : DEFAULT_ABOUT_SECTION.pillars,
    };
  }
  return DEFAULT_ABOUT_SECTION;
}

export async function updateAdminAboutSection(
  aboutConfig: AboutSectionConfig,
  actor: string
): Promise<AboutSectionConfig> {
  return withDatabaseErrorHandling(async () => {
    await updateSiteContentSection({ aboutSection: aboutConfig }, actor);
    await logAdminActivity({
      event: "update_about_section",
      category: "content",
      status: "success",
      actor,
      details: { enabled: aboutConfig.enabled, eyebrow: aboutConfig.eyebrow },
    });
    return aboutConfig;
  }, "Failed to update About section");
}

// -----------------------------------------------------------------------------
// 15. CONTACT MESSAGES
// -----------------------------------------------------------------------------

export async function getAdminContactMessages(options?: {
  status?: ContactMessageDocument["status"];
  page?: number;
  limit?: number;
}): Promise<PaginatedResult<ContactMessageDocument>> {
  return withDatabaseErrorHandling(async () => {
    const { page, limit, skip } = sanitizePagination(options);
    if (isNeonConfigured()) {
      try {
        const params: unknown[] = [];
        const whereSql = options?.status ? `WHERE status = $1` : "";
        if (options?.status) params.push(options.status);

        const countRow = await neonQueryOne<{ count: string }>(
          `SELECT COUNT(*) AS count FROM public.contact_messages ${whereSql}`,
          params
        );
        const total = Number(countRow?.count || 0);

        const rows = await neonQuery<ContactMessageRow>(
          `SELECT * FROM public.contact_messages ${whereSql} ORDER BY created_at DESC LIMIT $${
            params.length + 1
          } OFFSET $${params.length + 2}`,
          [...params, limit, skip]
        );
        return {
          items: rows.map(mapContactMessageFromDb),
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        };
      } catch (error) {
        console.warn("[Neon] getAdminContactMessages error:", error);
      }
    }

    let filtered = [...getStore().contactMessages];
    if (options?.status) filtered = filtered.filter((m) => m.status === options.status);
    return {
      items: filtered.slice(skip, skip + limit),
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit) || 1,
    };
  }, "Failed to retrieve contact inquiries");
}

export async function updateContactMessageStatus(
  id: string,
  action: "mark-read" | "mark-unread" | "archive",
  actor: string
): Promise<ContactMessageDocument | null> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ContactMessageRow, ContactMessageDocument>(
      "contact_messages",
      id,
      mapContactMessageFromDb,
      store.contactMessages
    );
    if (!existing) return null;

    const now = new Date();
    const dbUpdate: Record<string, unknown> = {};

    if (action === "mark-read") {
      existing.status = "read";
      existing.readAt = now;
      dbUpdate.status = "read";
      dbUpdate.read_at = now.toISOString();
    } else if (action === "mark-unread") {
      existing.status = "unread";
      existing.readAt = undefined;
      dbUpdate.status = "unread";
      dbUpdate.read_at = null;
    } else if (action === "archive") {
      existing.status = "archived";
      existing.archivedAt = now;
      dbUpdate.status = "archived";
      dbUpdate.archived_at = now.toISOString();
    }

    const memMsg = store.contactMessages.find((m) => m.id === id || m._id === id);
    if (memMsg) Object.assign(memMsg, existing);

    if (isNeonConfigured()) {
      await neonUpdateBy("contact_messages", "id", id, dbUpdate);
    }

    await logAdminActivity({
      event: `message_${action}`,
      category: "content",
      status: "success",
      actor,
      details: { id, sender: existing.name, action },
    });

    return existing;
  }, "Failed to update contact message status");
}

export async function deleteContactMessage(id: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const existing = await fetchAdminById<ContactMessageRow, ContactMessageDocument>(
      "contact_messages",
      id,
      mapContactMessageFromDb,
      store.contactMessages
    );
    if (!existing) return false;

    const idx = store.contactMessages.findIndex((m) => m.id === id || m._id === id);
    if (idx !== -1) store.contactMessages.splice(idx, 1);

    if (isNeonConfigured()) {
      await neonDeleteBy("contact_messages", "id", id);
    }

    await logAdminActivity({
      event: "delete_contact_message",
      category: "content",
      status: "success",
      actor,
      details: { id, sender: existing.name },
    });

    return true;
  }, "Failed to delete contact message");
}

export const updateAdminContactMessageStatus = updateContactMessageStatus;
export const deleteAdminContactMessage = deleteContactMessage;

// -----------------------------------------------------------------------------
// 16. REVISIONS & RESTORATION
// -----------------------------------------------------------------------------

export async function getAdminRevisions(
  contentId?: string,
  options?: PaginationParams
): Promise<PaginatedResult<RevisionDocument>> {
  return withDatabaseErrorHandling(async () => {
    const { page, limit, skip } = sanitizePagination(options);
    if (isNeonConfigured()) {
      try {
        const params: unknown[] = [];
        const whereSql = contentId ? `WHERE content_id = $1` : "";
        if (contentId) params.push(contentId);

        const countRow = await neonQueryOne<{ count: string }>(
          `SELECT COUNT(*) AS count FROM public.revisions ${whereSql}`,
          params
        );
        const total = Number(countRow?.count || 0);

        const rows = await neonQuery<RevisionRow>(
          `SELECT * FROM public.revisions ${whereSql} ORDER BY timestamp DESC LIMIT $${
            params.length + 1
          } OFFSET $${params.length + 2}`,
          [...params, limit, skip]
        );
        return {
          items: rows.map(mapRevisionFromDb),
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        };
      } catch (error) {
        console.warn("[Neon] getAdminRevisions error:", error);
      }
    }

    let filtered = [...getStore().revisions];
    if (contentId) filtered = filtered.filter((r) => r.contentId === contentId);
    return {
      items: filtered.slice(skip, skip + limit),
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit) || 1,
    };
  }, "Failed to retrieve document revisions");
}

export async function restoreRevision(revisionId: string, actor: string): Promise<boolean> {
  return withDatabaseErrorHandling(async () => {
    const store = getStore();
    const revision = await fetchAdminById<RevisionRow, RevisionDocument>(
      "revisions",
      revisionId,
      mapRevisionFromDb,
      store.revisions
    );
    if (!revision) {
      throw new Error("Revision record not found");
    }

    const stateToRestore = revision.previousState || revision.newState;
    if (!stateToRestore) {
      throw new Error("Revision does not contain valid state data to restore");
    }

    const cleanState = { ...stateToRestore };
    delete cleanState._id;
    delete cleanState.id;
    delete cleanState.createdAt;
    cleanState.updatedAt = new Date();

    switch (revision.contentType) {
      case "profile":
        await updateAdminProfile(cleanState as Partial<ProfileDocument>, actor);
        break;
      case "hero":
        await updateAdminHero(cleanState as Partial<HeroDocument>, actor);
        break;
      case "about":
        await updateAdminAbout(cleanState as Partial<AboutDocument>, actor);
        break;
      case "skill":
        await updateAdminSkill(revision.contentId, cleanState as Partial<SkillDocument>, actor);
        break;
      case "experience":
        await updateAdminExperience(revision.contentId, cleanState as Partial<ExperienceDocument>, actor);
        break;
      case "project":
        await updateAdminProject(revision.contentId, cleanState as Partial<ProjectDocument>, actor);
        break;
      case "achievement":
        await updateAdminAchievement(revision.contentId, cleanState as Partial<AchievementDocument>, actor);
        break;
      case "certification":
        await updateAdminCertification(revision.contentId, cleanState as Partial<CertificationDocument>, actor);
        break;
      case "metric":
        await updateAdminMetric(revision.contentId, cleanState as Partial<MetricDocument>, actor);
        break;
      case "contact_settings":
        await updateAdminContactSettings(cleanState as Partial<ContactSettingsDocument>, actor);
        break;
      case "seo":
        await updateAdminSeo(cleanState as Partial<SeoMetadataDocument>, actor);
        break;
      case "site_content":
        await updateSiteContentSection(cleanState as Partial<SiteContentDocument>, actor);
        break;
      default:
        throw new Error(`Unsupported content type for revision restoration: ${revision.contentType}`);
    }

    await logAdminActivity({
      event: "restore_revision",
      category: "content",
      status: "success",
      actor,
      details: { revisionId, contentType: revision.contentType, contentId: revision.contentId },
    });

    return true;
  }, "Failed to restore content revision");
}

// -----------------------------------------------------------------------------
// 17. ACTIVITY AUDIT LOGS
// -----------------------------------------------------------------------------

export async function getAdminActivityLogs(options?: {
  page?: number;
  limit?: number;
  category?: ActivityLogDocument["category"];
}): Promise<PaginatedResult<ActivityLogDocument>> {
  return withDatabaseErrorHandling(async () => {
    const { page, limit, skip } = sanitizePagination(options);
    if (isNeonConfigured()) {
      try {
        const params: unknown[] = [];
        const whereSql = options?.category ? `WHERE category = $1` : "";
        if (options?.category) params.push(options.category);

        const countRow = await neonQueryOne<{ count: string }>(
          `SELECT COUNT(*) AS count FROM public.activity_logs ${whereSql}`,
          params
        );
        const total = Number(countRow?.count || 0);

        const rows = await neonQuery<ActivityLogRow>(
          `SELECT * FROM public.activity_logs ${whereSql} ORDER BY timestamp DESC LIMIT $${
            params.length + 1
          } OFFSET $${params.length + 2}`,
          [...params, limit, skip]
        );
        return {
          items: rows.map(mapActivityLogFromDb),
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        };
      } catch (error) {
        console.warn("[Neon] getAdminActivityLogs error:", error);
      }
    }

    let filtered = [...getStore().activityLogs];
    if (options?.category) filtered = filtered.filter((a) => a.category === options.category);
    return {
      items: filtered.slice(skip, skip + limit),
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit) || 1,
    };
  }, "Failed to retrieve activity audit logs");
}
