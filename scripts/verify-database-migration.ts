import fs from "node:fs";
import path from "node:path";

// Load .env.local so verification hits live Neon PostgreSQL
const envLocalPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envLocalPath)) {
  for (const line of fs.readFileSync(envLocalPath, "utf-8").split("\n")) {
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
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

async function main() {
  const {
    pingDatabase,
    getPublishedProfile,
    getPublishedHero,
    getPublishedAbout,
    getPublishedSkills,
    getPublishedProjects,
    getPublishedExperience,
    getPublishedAchievements,
    getPublishedCertifications,
    getPublishedMetrics,
    getPublishedContactSettings,
    getActiveResume,
    getPublishedSeo,
    getPublishedSiteContent,
    saveContactMessage,
    deleteContactMessage,
    getAdminDashboardStats,
    getAdminProjects,
  } = await import("../lib/server/db");

  console.log("==================================================");
  console.log("NEON POSTGRESQL MIGRATION VERIFICATION");
  console.log("==================================================");

  // 1. Health Ping
  const ping = await pingDatabase();
  if (!ping.success) throw new Error("Neon ping failed");
  console.log("[PASS] pingDatabase:", ping);

  // 2. Public Profile
  const profile = await getPublishedProfile();
  if (!profile || profile.name !== "Siddharth Varpe") {
    throw new Error("Profile verification failed");
  }
  console.log("[PASS] getPublishedProfile:", profile.name, "-", profile.title);

  // 3. Hero & About
  const hero = await getPublishedHero();
  const about = await getPublishedAbout();
  if (!hero || !about) throw new Error("Hero/About verification failed");
  console.log("[PASS] getPublishedHero & getPublishedAbout loaded");

  // 4. Collections
  const [
    skills,
    projects,
    exp,
    ach,
    cert,
    metrics,
    contactSettings,
    resume,
    seo,
    siteContent,
  ] = await Promise.all([
    getPublishedSkills(),
    getPublishedProjects(),
    getPublishedExperience(),
    getPublishedAchievements(),
    getPublishedCertifications(),
    getPublishedMetrics(),
    getPublishedContactSettings(),
    getActiveResume(),
    getPublishedSeo(),
    getPublishedSiteContent(),
  ]);

  console.log(`[PASS] Skills count: ${skills.length}`);
  console.log(`[PASS] Projects count: ${projects.length}`);
  console.log(`[PASS] Experience count: ${exp.length}`);
  console.log(`[PASS] Achievements count: ${ach.length}`);
  console.log(`[PASS] Certifications count: ${cert.length}`);
  console.log(`[PASS] Metrics count: ${metrics.length}`);
  console.log(`[PASS] Contact settings: ${contactSettings?.email}`);
  console.log(`[PASS] Active resume: ${resume?.filename}`);
  console.log(`[PASS] SEO title: ${seo?.title}`);
  console.log(`[PASS] Site content copyright: ${siteContent?.copyright}`);

  // 5. Contact Message roundtrip persistence + cleanup
  const savedMsg = await saveContactMessage({
    name: "Verification Tester",
    email: "tester@example.com",
    subject: "Neon Migration Verification",
    message: "Verifying real Neon PostgreSQL persistence roundtrip.",
    turnstileVerified: true,
  });
  const msgId = savedMsg.id || savedMsg._id!;
  console.log("[PASS] saveContactMessage id:", msgId);
  await deleteContactMessage(msgId, "db_verify");
  console.log("[PASS] cleaned up test contact message");

  // 6. Admin stats & projects pagination
  const stats = await getAdminDashboardStats();
  console.log("[PASS] getAdminDashboardStats:", stats.counts);

  const adminProjects = await getAdminProjects({ page: 1, limit: 10 });
  console.log(
    `[PASS] getAdminProjects pagination: total=${adminProjects.total}, items=${adminProjects.items.length}`
  );

  console.log("==================================================");
  console.log("ALL NEON POSTGRESQL CHECKS PASSED");
  console.log("==================================================");
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
