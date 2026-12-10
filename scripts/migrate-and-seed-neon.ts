/**
 * Automated Neon Serverless PostgreSQL Schema Migration & Seeding Script
 * =============================================================================
 * 1. Applies `neon/migrations/001_schema.sql` idempotently via `pg.Pool`.
 * 2. Seeds all portfolio collections, section configurations, and defaults from
 *    the unified store (`data/portfolio-seed-data.json` + default configs).
 * 3. Idempotently ensures the initial admin account exists in Neon Better Auth tables.
 *
 * Usage:
 *   npm run db:seed
 * =============================================================================
 */

import fs from "node:fs";
import path from "node:path";

// Load .env.local before importing server modules
const envLocalPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envLocalPath)) {
  const envContent = fs.readFileSync(envLocalPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

async function main() {
  const { getNeonPool, getNeonConnectionString, neonUpsert } = await import("../lib/neon/client");
  const { getStore } = await import("../lib/server/db/store");
  const mappers = await import("../lib/server/db/mappers");
  const { ensureBootstrapAdmin } = await import("../lib/server/auth/bootstrap");

  const connStr = getNeonConnectionString();
  const pool = getNeonPool();
  if (!connStr || !pool) {
    console.error("❌ ERROR: DATABASE_URL is not configured in environment.");
    process.exit(1);
  }

  console.log("🚀 Starting Neon Serverless PostgreSQL Migration & Seeding...");

  // 1. Apply SQL Schema
  const schemaPath = path.resolve(process.cwd(), "neon/migrations/001_schema.sql");
  const schemaSql = fs.readFileSync(schemaPath, "utf-8");
  await pool.query(schemaSql);
  console.log("✅ Applied Neon schema and performance indexes (neon/migrations/001_schema.sql).");

  // 2. Seed all unified store documents
  const store = getStore();

  await neonUpsert("profiles", {
    id: store.profile.id || "profile_root",
    ...mappers.mapProfileToDb(store.profile),
  });
  console.log("✅ Seeded profile.");

  await neonUpsert("heroes", {
    id: store.hero.id || "hero_root",
    ...mappers.mapHeroToDb(store.hero),
  });
  console.log("✅ Seeded hero.");

  await neonUpsert("abouts", {
    id: store.about.id || "about_root",
    ...mappers.mapAboutToDb(store.about),
  });
  console.log("✅ Seeded about.");

  for (const cat of store.skillCategories) {
    await neonUpsert("skill_categories", {
      id: cat.id || cat._id || `cat_${cat.name.toLowerCase().replace(/\W+/g, "_")}`,
      ...mappers.mapSkillCategoryToDb(cat),
    });
  }
  console.log(`✅ Seeded ${store.skillCategories.length} skill categories.`);

  for (const skill of store.skills) {
    await neonUpsert("skills", {
      id: skill.id || skill._id,
      ...mappers.mapSkillToDb(skill),
    });
  }
  console.log(`✅ Seeded ${store.skills.length} skills.`);

  for (const exp of store.experience) {
    await neonUpsert("experiences", {
      id: exp.id || exp._id,
      ...mappers.mapExperienceToDb(exp),
    });
  }
  console.log(`✅ Seeded ${store.experience.length} experiences.`);

  for (const proj of store.projects) {
    await neonUpsert("projects", {
      id: proj.id || proj._id,
      ...mappers.mapProjectToDb(proj),
    });
  }
  console.log(`✅ Seeded ${store.projects.length} projects.`);

  for (const ach of store.achievements) {
    await neonUpsert("achievements", {
      id: ach.id || ach._id,
      ...mappers.mapAchievementToDb(ach),
    });
  }
  console.log(`✅ Seeded ${store.achievements.length} achievements.`);

  for (const cert of store.certifications) {
    await neonUpsert("certifications", {
      id: cert.id || cert._id,
      ...mappers.mapCertificationToDb(cert),
    });
  }
  console.log(`✅ Seeded ${store.certifications.length} certifications.`);

  for (const metric of store.metrics) {
    await neonUpsert("metrics", {
      id: metric.id || metric._id,
      ...mappers.mapMetricToDb(metric),
    });
  }
  console.log(`✅ Seeded ${store.metrics.length} metrics.`);

  await neonUpsert("contact_settings", {
    id: store.contactSettings.id || "contact_settings_root",
    ...mappers.mapContactSettingsToDb(store.contactSettings),
  });
  console.log("✅ Seeded contact settings.");

  for (const resume of store.resumes) {
    await neonUpsert("resumes", {
      id: resume.id || resume._id,
      ...mappers.mapResumeToDb(resume),
    });
  }
  console.log(`✅ Seeded ${store.resumes.length} resumes.`);

  await neonUpsert("seo", {
    id: store.seo.id || "seo_root",
    ...mappers.mapSeoToDb(store.seo),
  });
  console.log("✅ Seeded SEO metadata.");

  await neonUpsert("site_content", {
    id: store.siteContent.id || "site_content_root",
    ...mappers.mapSiteContentToDb(store.siteContent),
  });
  console.log("✅ Seeded site_content (with all section configs).");

  // 3. Ensure bootstrap admin credentials in Neon Better Auth tables
  const bootstrapRes = await ensureBootstrapAdmin();
  console.log(`✅ Auth bootstrap check: ${bootstrapRes.message}`);

  await pool.end();
  console.log("🎉 Neon PostgreSQL migration and seed completed cleanly.");
}

main().catch((err) => {
  console.error("❌ Neon migration/seed failed:", err);
  process.exit(1);
});
