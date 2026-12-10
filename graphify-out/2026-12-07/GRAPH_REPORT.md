# Graph Report - Portfolio  (2026-12-07)

## Corpus Check
- 314 files · ~482,465 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 2234 nodes · 5317 edges · 161 communities (132 shown, 29 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6130472`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DEVELOPMENT_RULES.md
- SECURITY.md
- [slug]/page.tsx
- mappers.ts
- design-system/page.tsx
- PageHeroConfig
- run-qa-suite.ts
- cn
- admin/certifications/page.tsx
- admin.ts
- achievements-manager.tsx
- PRD.md
- SkillDocument
- motion-wrapper.tsx
- math
- withDatabaseErrorHandling
- ref_next_server
- resume/[id]/route.ts
- page-heroes/route.ts
- TechStack.md
- validations/models.ts
- seo.ts
- requireAdminSession
- ref_node_path
- achievements/[id]/route.ts
- session.ts
- opportunities-editor.tsx
- seo/route.ts
- ProjectDocument
- store.ts
- 17. Admin CMS Requirements
- compilerOptions
- certifications/[id]/route.ts
- package.json
- DEVELOPMENT_PHASES.md
- 23. Technical Stack
- 31. APPROVED TECHNOLOGY STACK
- about-editor.tsx
- types/models.ts
- 4. CROSS-PHASE SECURITY RULE
- 63. PRODUCTION SECURITY CHECKLIST
- skills/route.ts
- components_public_index_featuredprojectsslider
- PHASE 8 — HOME & CORE PUBLIC PAGES
- Design System Specification — Dark Systems / Technical Editorial
- dependencies
- devDependencies
- 3.1 Recruiters / Hiring Managers
- site-content-editor.tsx
- taxonomy-editor.tsx
- content.ts
- verify-desktop-hero.ts
- rate-limit.ts
- featured/route.ts
- IStorageService
- 61. TESTING SECURITY CONTROLS
- 37. Why This Stack
- error-boundary-view.tsx
- scripts
- 13. Skills Page
- eslint.config.mjs
- 4. Product Principles
- Required sections
- 38. Explicitly Rejected / Avoided Technologies
- not-found-view.tsx
- PHASE 11 — 3D, MOTION & PREMIUM INTERACTIONS
- PHASE 4 — AUTHENTICATION & ADMIN SECURITY
- PHASE 6 — MEDIA & RESUME MANAGEMENT
- PHASE 10 — CONTACT SYSTEM
- Verify
- 72. DECISION LOGIC
- metrics/[id]/route.ts
- icon.tsx
- 2. PHASE GATES
- PHASE 15 — PRODUCTION DEPLOYMENT
- PHASE 2 — DESIGN SYSTEM & VISUAL FOUNDATION
- PHASE 3 — DATABASE & CONTENT ARCHITECTURE
- PHASE 5 — ADMIN CMS
- PHASE 7 — PUBLIC SITE SHELL
- PHASE 9 — PROJECTS & CASE STUDIES
- PHASE 13 — TESTING & SECURITY HARDENING
- 3. SECURITY DOCUMENT ANALYSIS PROTOCOL
- 57. TEST BEFORE DECLARING COMPLETE
- Current projects
- PHASE 0 — PROJECT INITIALIZATION
- PHASE 14 — PERFORMANCE & ACCESSIBILITY OPTIMIZATION
- PHASE 1 — ARCHITECTURE & APPLICATION FOUNDATION
- PHASE 12 — SEO, ANALYTICS & DISCOVERABILITY
- PHASE 17 — DOCUMENTATION & HANDOVER
- SR Enterprises
- 16. Contact Page
- 19. Database Requirements
- 2. Product Goals
- 33. Admin Messages Page
- 39. Testing Strategy
- 42. Success Metrics
- 43. MVP Scope
- 28. End-to-End Testing — Playwright
- 32. Rendering Strategy
- 25. Security Requirements
- 6. 3D & Motion Strategy
- 5. XSS — CROSS-SITE SCRIPTING
- 74. FINAL SECURITY COMMANDMENT
- 13. Database — Supabase PostgreSQL (Approved Architecture)
- 18. Authentication — Better Auth
- 19. Email — Resend
- 20. Anti-Spam — Cloudflare Turnstile
- 3. Framework — Next.js
- 9. 3D — Three.js
- db.ts
- postcss.config.mjs
- README.md
- Siddharth Varpe Portfolio — Security Constitution
- 2. ABSOLUTE SECURITY RULE
- 72. SECURITY DECISION ESCALATION
- 7. INSECURE FILE UPLOADS
- 12. Animation — Motion
- 15. Database Collections
- 21. File Storage — Vercel Blob
- 23. Deployment — Vercel
- 29. Environment Configuration
- 4. Language — TypeScript
- 5. Frontend — React
- Technical Stack Specification
- {
  signIn,
  signOut,
  useSession,
  getSession,
  changePassword,
}
- projects-manager.tsx
- next.config.ts
- ResendEmailService
- @playwright/test
- useToast
- media-manager.tsx
- site-content/route.ts
- contact/route.ts
- server-only.ts
- featured-highlights-section.tsx
- server-only
- zod
- types/index.ts
- validations/common.ts
- experience/[id]/route.ts
- messages-manager.tsx
- react
- resume/upload/route.ts
- contact-settings/route.ts
- project-form.tsx
- supabase-adapter.ts
- ref_fs
- metrics-manager.tsx
- hero-editor.tsx
- opportunities-section.test.ts
- server.ts
- pil
- resume-manager.tsx
- ref_playwright
- bootstrap.ts
- sys
- empty-state.tsx
- errors.ts

## God Nodes (most connected - your core abstractions)
1. `requireAdminSession()` - 179 edges
2. `react` - 111 edges
3. `withDatabaseErrorHandling()` - 91 edges
4. `getStore()` - 86 edges
5. `getSupabaseAdmin()` - 84 edges
6. `cn()` - 82 edges
7. `lucide-react` - 76 edges
8. `logAdminActivity()` - 47 edges
9. `useToast()` - 43 edges
10. `ProjectDocument` - 37 edges

## Surprising Connections (you probably didn't know these)
- `NewProjectPage()` --calls--> `requireAdminSession()`  [EXTRACTED]
  app/admin/projects/new/page.tsx → lib/server/auth/session.ts
- `GET()` --calls--> `getActiveResume()`  [EXTRACTED]
  app/api/resume/download/route.ts → lib/server/db/repositories/content.ts
- `ContactSettingsEditorProps` --references--> `ContactSettingsDocument`  [EXTRACTED]
  components/admin/editors/contact-settings-editor.tsx → types/models.ts
- `HeroEditorProps` --references--> `HeroDocument`  [EXTRACTED]
  components/admin/editors/hero-editor.tsx → types/models.ts
- `ProfileEditorProps` --references--> `ProfileDocument`  [EXTRACTED]
  components/admin/editors/profile-editor.tsx → types/models.ts

## Import Cycles
- None detected.

## Communities (161 total, 29 thin omitted)

### Community 0 - "DEVELOPMENT_RULES.md"
Cohesion: 0.03
Nodes (76): 10. RESPONSIVE QUALITY, 11. ACCESSIBILITY IS NOT OPTIONAL, 12. PERFORMANCE IS A FEATURE, 13. 3D MUST HAVE A PURPOSE, 14. PROGRESSIVE 3D, 15. ANIMATION RULES, 16. NO FAKE CONTENT, 17. METRICS MUST BE REAL (+68 more)

### Community 1 - "SECURITY.md"
Cohesion: 0.03
Nodes (66): 10. BROKEN PASSWORD RESET, 11. WEAK SESSION MANAGEMENT, 12. JWT SECRETS, 13. PERMISSIVE CORS, 14. RATE LIMITS, 15. EXPOSED ENVIRONMENT VARIABLES, 16. DEFAULT CREDENTIALS, 17. UNSIGNED WEBHOOKS (+58 more)

### Community 2 - "[slug]/page.tsx"
Cohesion: 0.09
Nodes (39): metadata, metadata, metadata, generateMetadata(), ProjectPageProps, metadata, ContactForm(), ContactFormProps (+31 more)

### Community 3 - "mappers.ts"
Cohesion: 0.16
Nodes (20): mapContactSettingsToDb(), mapHeroToDb(), AboutRow, AchievementRow, ActivityLogRow, CertificationRow, ContactMessageRow, ContactSettingsRow (+12 more)

### Community 4 - "design-system/page.tsx"
Cohesion: 0.08
Nodes (30): metadata, AdminPanelProps, LoginFormProps, Button, ButtonProps, Checkbox, CheckboxProps, FormErrorText() (+22 more)

### Community 5 - "PageHeroConfig"
Cohesion: 0.11
Nodes (35): HERO_VARIANTS, PAGE_KEYS, PageHeroEditorProps, DynamicHeroProps, HeroCtaButton(), HeroCtaProps, ConversionHeroProps, ConversionHeroVariant() (+27 more)

### Community 6 - "run-qa-suite.ts"
Cohesion: 0.48
Nodes (6): checkRoute(), fetchRoute(), main(), results, runTest(), TestResult

### Community 7 - "cn"
Cohesion: 0.09
Nodes (30): PageIntro(), PageIntroProps, components_ui_index_bodytext, components_ui_index_displayheadline, MetadataItem(), MetadataItemProps, MetadataList(), MetadataListProps (+22 more)

### Community 8 - "admin/certifications/page.tsx"
Cohesion: 0.12
Nodes (21): AdminCertificationsPage(), dynamic, metadata, AdminDistinctionsPage(), dynamic, metadata, dynamic, GET() (+13 more)

### Community 9 - "admin.ts"
Cohesion: 0.07
Nodes (29): DEFAULT_FEATURED_SECTION, DEFAULT_PAGE_HEROES, DEFAULT_TECHNICAL_TAXONOMY, mapAboutToDb(), mapActivityLogFromDb(), mapContactMessageFromDb(), mapMediaFromDb(), mapMediaToDb() (+21 more)

### Community 10 - "achievements-manager.tsx"
Cohesion: 0.25
Nodes (7): AdminAchievementsPage(), dynamic, metadata, AchievementsManager(), AchievementsManagerProps, lib_server_db_getadminachievements, types_index_achievementdocument

### Community 11 - "PRD.md"
Cohesion: 0.06
Nodes (34): 12. Project Case Study Requirements, 14. Achievements Page, 15. Certifications Page, 18. Authentication Requirements, 1. Product Overview, 20. Media Storage, 21. Email Requirements, 22. Anti-Spam & Abuse Prevention (+26 more)

### Community 12 - "SkillDocument"
Cohesion: 0.16
Nodes (21): SkillsManagerProps, DynamicOrbit(), DynamicOrbitProps, SkillsApproachBanner(), SkillsApproachBannerProps, CATEGORY_ICON_MAP, SkillsCategoryGrid(), SkillsCategoryGridProps (+13 more)

### Community 13 - "motion-wrapper.tsx"
Cohesion: 0.09
Nodes (24): PublicLayoutProps, revalidate, AnimatedDivider(), AnimatedDividerProps, HoverCard(), HoverCardProps, Reveal(), RevealProps (+16 more)

### Community 15 - "withDatabaseErrorHandling"
Cohesion: 0.07
Nodes (97): AdminAboutPage(), dynamic, metadata, AdminSkillsPage(), dynamic, GET(), PUT(), PATCH() (+89 more)

### Community 16 - "ref_next_server"
Cohesion: 0.08
Nodes (20): dynamic, GET(), PUT(), DELETE(), dynamic, RouteParams, DELETE(), dynamic (+12 more)

### Community 17 - "resume/[id]/route.ts"
Cohesion: 0.12
Nodes (14): dynamic, POST(), RouteParams, DELETE(), dynamic, PUT(), RouteParams, dynamic (+6 more)

### Community 18 - "page-heroes/route.ts"
Cohesion: 0.18
Nodes (12): AdminPageHeroesPage(), dynamic, metadata, dynamic, GET(), PUT(), updatePageHeroBodySchema, PageHeroEditor() (+4 more)

### Community 19 - "TechStack.md"
Cohesion: 0.08
Nodes (24): 10. React Three Fiber, 11. @react-three/drei, 14. Supabase Client & PostgreSQL Integration Layer, 16. Validation — Zod, 17. Forms — React Hook Form, 1. Stack Philosophy, 22. Images — Next/Image, 24. Version Control — Git + GitHub (+16 more)

### Community 20 - "validations/models.ts"
Cohesion: 0.05
Nodes (47): dynamic, GET(), PUT(), dynamic, GET(), PUT(), dynamic, POST() (+39 more)

### Community 21 - "seo.ts"
Cohesion: 0.08
Nodes (36): app_globals, helveticaFallback, metadata, RootLayout(), viewport, AboutPage(), metadata, AchievementsPage() (+28 more)

### Community 22 - "requireAdminSession"
Cohesion: 0.06
Nodes (37): dynamic, EditProjectPage(), EditProjectPageProps, metadata, dynamic, GET(), PUT(), dynamic (+29 more)

### Community 23 - "ref_node_path"
Cohesion: 0.15
Nodes (9): dynamic, GET(), lib_server_db_getactiveresume, ref_node_fs_promises, ref_node_path, @vitejs/plugin-react, ref_vitest_config, VIEWPORTS (+1 more)

### Community 24 - "achievements/[id]/route.ts"
Cohesion: 0.15
Nodes (11): DELETE(), dynamic, PUT(), RouteParams, dynamic, GET(), POST(), lib_server_db_createadminachievement (+3 more)

### Community 25 - "session.ts"
Cohesion: 0.12
Nodes (17): AdminActivityPage(), dynamic, metadata, dynamic, GET(), changePasswordSchema, POST(), ActivityManager() (+9 more)

### Community 26 - "opportunities-editor.tsx"
Cohesion: 0.36
Nodes (6): BADGE_ICONS, OpportunitiesEditorProps, OpenForOpportunitiesSection(), DEFAULT_OPPORTUNITIES_SECTION, OpportunitiesSectionConfig, OpportunityBadge

### Community 27 - "seo/route.ts"
Cohesion: 0.18
Nodes (9): AdminSeoPage(), dynamic, metadata, dynamic, GET(), PUT(), lib_server_db_getadminseo, lib_server_db_updateadminseo (+1 more)

### Community 28 - "ProjectDocument"
Cohesion: 0.05
Nodes (57): ExperienceManager(), ExperienceManagerProps, ExperienceCard(), ExperienceCardProps, renderHighlightedText(), ExperienceHero(), ExperiencePageView(), ExperienceTimeline() (+49 more)

### Community 29 - "store.ts"
Cohesion: 0.19
Nodes (21): data_portfolio_seed_data, DashboardStats, assignIds(), ensureDates(), initializeStore(), InMemoryStore, ref_node_crypto, ContentStatus (+13 more)

### Community 30 - "17. Admin CMS Requirements"
Cohesion: 0.11
Nodes (19): 17. Admin CMS Requirements, About, Account & Security, Achievements, Activity Log, Certifications, Contact & Socials, Dashboard (+11 more)

### Community 31 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 32 - "certifications/[id]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE(), dynamic, PUT(), RouteParams, lib_server_db_deleteadmincertification, lib_server_db_updateadmincertification

### Community 33 - "package.json"
Cohesion: 0.09
Nodes (21): name, private, version, better-auth, eslint, eslint-config-next, jsdom, motion (+13 more)

### Community 34 - "DEVELOPMENT_PHASES.md"
Cohesion: 0.12
Nodes (14): 0. PURPOSE OF THIS DOCUMENT, 10. PHASE COMPLETION REPORT, 11. FINAL DEFINITION OF COMPLETE, 12. FINAL ANTIGRAVITY EXECUTION PRINCIPLE, 1. SOURCE-OF-TRUTH HIERARCHY, 3. GLOBAL DEVELOPMENT SEQUENCE, 5. DEPENDENCY RULE, 6. USER-PROVIDED ASSET DEPENDENCIES (+6 more)

### Community 35 - "23. Technical Stack"
Cohesion: 0.12
Nodes (16): 23. Technical Stack, 3D, Analytics / Monitoring, Animation, Anti-Spam, Authentication, Core, Database (+8 more)

### Community 36 - "31. APPROVED TECHNOLOGY STACK"
Cohesion: 0.14
Nodes (14): 31. APPROVED TECHNOLOGY STACK, 3D, Analytics, Anti-spam, Authentication, Core, Data, Deployment (+6 more)

### Community 37 - "about-editor.tsx"
Cohesion: 0.11
Nodes (20): AboutEditorProps, TabKey, AboutContent(), AboutContentProps, ExperiencePageViewProps, DEFAULT_ABOUT_SECTION, types_index_aboutdocument, types_index_aboutmetricitem (+12 more)

### Community 38 - "types/models.ts"
Cohesion: 0.10
Nodes (26): CertificationsManagerProps, PRESET_TAGS, HeroSectionProps, VerifiedDistinctionsSectionProps, DEFAULT_DISTINCTIONS_SECTION, AuditableEntity, BaseEntity, CertificationDocument (+18 more)

### Community 39 - "4. CROSS-PHASE SECURITY RULE"
Cohesion: 0.15
Nodes (13): 4. CROSS-PHASE SECURITY RULE, Phase 1, Phase 10, Phase 11, Phase 12, Phase 13, Phase 15–16, Phase 3 (+5 more)

### Community 40 - "63. PRODUCTION SECURITY CHECKLIST"
Cohesion: 0.15
Nodes (13): 63. PRODUCTION SECURITY CHECKLIST, API, Authentication, Authorization, CSRF, Deployment, Logs, Secrets (+5 more)

### Community 41 - "skills/route.ts"
Cohesion: 0.07
Nodes (23): dynamic, metadata, DELETE(), dynamic, PUT(), RouteParams, dynamic, GET() (+15 more)

### Community 43 - "PHASE 8 — HOME & CORE PUBLIC PAGES"
Cohesion: 0.17
Nodes (12): About, Acceptance Criteria, Achievements, Approved Hero Direction, Certifications, Experience, Home, Objective (+4 more)

### Community 44 - "Design System Specification — Dark Systems / Technical Editorial"
Cohesion: 0.17
Nodes (11): 1. Locked Visual Direction: Dark Systems / Technical Editorial, 2. Locked Core Principles, 3. Design Tokens, 4. Typography Hierarchy, 5. Layout Primitives, 6. Accessibility & Security Gates, Atmospheric Attributes:, Color System (+3 more)

### Community 45 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, better-auth, lucide-react, motion, next, react, react-dom, server-only (+5 more)

### Community 46 - "devDependencies"
Cohesion: 0.11
Nodes (18): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, jsdom, @playwright/test, postcss, tailwindcss (+10 more)

### Community 47 - "3.1 Recruiters / Hiring Managers"
Cohesion: 0.17
Nodes (12): 3.1 Recruiters / Hiring Managers, 3.2 Freelance / Client Prospects, 3.3 Portfolio Administrator — Siddharth, 3. Target Users, Need, Need, Need, Success condition (+4 more)

### Community 48 - "site-content-editor.tsx"
Cohesion: 0.43
Nodes (5): SiteContentEditorProps, DEFAULT_FOOTER_SECTION, PublishedFooterData, FooterSectionConfig, SiteContentDocument

### Community 49 - "taxonomy-editor.tsx"
Cohesion: 0.13
Nodes (15): AdminTaxonomyPage(), dynamic, metadata, GET(), ACCENT_OPTIONS, MOBILE_VISIBILITY_OPTIONS, OPACITY_OPTIONS, POPULAR_SKILL_ICONS (+7 more)

### Community 50 - "content.ts"
Cohesion: 0.09
Nodes (45): HomePage(), metadata, components_public_index_featuredhighlightssection, components_public_index_herosection, components_public_index_openforopportunitiessection, components_public_index_professionaltracksection, components_public_index_technicaltaxonomysection, components_public_index_verifieddistinctionssection (+37 more)

### Community 51 - "verify-desktop-hero.ts"
Cohesion: 0.33
Nodes (4): AFTER_MOBILE_DIR, DESKTOP_VIEWPORTS, MOBILE_VIEWPORTS, OUT_DIR

### Community 52 - "rate-limit.ts"
Cohesion: 0.29
Nodes (8): checkRateLimit(), cleanupStaleEntries(), hashClientIp(), lastCleanup, RateLimitRecord, RateLimitResult, rateLimitStore, resetRateLimitStore()

### Community 53 - "featured/route.ts"
Cohesion: 0.21
Nodes (10): AdminFeaturedPage(), dynamic, metadata, dynamic, GET(), PUT(), lib_server_db_getadminfeaturedsection, getAdminFeaturedSection() (+2 more)

### Community 55 - "61. TESTING SECURITY CONTROLS"
Cohesion: 0.20
Nodes (10): 61. TESTING SECURITY CONTROLS, API authorization, Authentication, Authorization, CSRF, File uploads, Input, Rate limits (+2 more)

### Community 56 - "37. Why This Stack"
Cohesion: 0.20
Nodes (10): 37. Why This Stack, Better Auth, Next.js + TypeScript, Resend, Supabase PostgreSQL, Three.js + React Three Fiber, Turnstile, Vercel Blob (+2 more)

### Community 58 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, db:seed, db:verify, dev, lint, start, test:qa (+1 more)

### Community 59 - "13. Skills Page"
Cohesion: 0.22
Nodes (9): 13. Skills Page, AI, Backend / APIs, Databases, Deployment, Design, Frontend, Languages (+1 more)

### Community 60 - "eslint.config.mjs"
Cohesion: 0.14
Nodes (9): compat, __dirname, eslintConfig, __filename, @eslint/eslintrc, ref_path, ref_url, VIEWPORTS (+1 more)

### Community 61 - "4. Product Principles"
Cohesion: 0.25
Nodes (8): 4.1 Proof Over Claims, 4.2 Quality Over Quantity, 4.3 Original Design, 4.4 Progressive Enhancement, 4.5 Mobile First, 4.6 Performance Is a Feature, 4.7 Content Is Data, 4. Product Principles

### Community 62 - "Required sections"
Cohesion: 0.25
Nodes (8): 8.1 Header, 8.2 Hero, 8.3 Impact Metrics, 8.4 Featured Projects, 8.5 About Preview, 8.6 Final CTA, 8. Home Page Requirements, Required sections

### Community 63 - "38. Explicitly Rejected / Avoided Technologies"
Cohesion: 0.25
Nodes (8): 38. Explicitly Rejected / Avoided Technologies, Docker, Firebase, GraphQL, MongoDB Atlas, Python / FastAPI, Redis, Redux

### Community 65 - "PHASE 11 — 3D, MOTION & PREMIUM INTERACTIONS"
Cohesion: 0.29
Nodes (7): 3D Concept, Acceptance Criteria, Motion, Objective, PHASE 11 — 3D, MOTION & PREMIUM INTERACTIONS, Rules, Technology

### Community 66 - "PHASE 4 — AUTHENTICATION & ADMIN SECURITY"
Cohesion: 0.29
Nodes (7): Acceptance Criteria, Bootstrap Credentials, Objective, PHASE 4 — AUTHENTICATION & ADMIN SECURITY, Security Review, Tasks, Technology

### Community 67 - "PHASE 6 — MEDIA & RESUME MANAGEMENT"
Cohesion: 0.29
Nodes (7): Acceptance Criteria, Media Types, Objective, PHASE 6 — MEDIA & RESUME MANAGEMENT, Professional Photo Dependency, Security, Technology

### Community 68 - "PHASE 10 — CONTACT SYSTEM"
Cohesion: 0.29
Nodes (7): Acceptance Criteria, Admin Messages, Approved Architecture, Objective, PHASE 10 — CONTACT SYSTEM, Reliability Rule, Security

### Community 69 - "Verify"
Cohesion: 0.29
Nodes (7): Admin, Contact, Objective, PHASE 16 — PRODUCTION VERIFICATION, Public, Security, Verify

### Community 70 - "72. DECISION LOGIC"
Cohesion: 0.29
Nodes (7): 72. DECISION LOGIC, If ambiguous:, If explicitly prohibited:, If explicitly required:, If necessary to make an approved feature function:, If security-sensitive and ambiguous:, If useful but not required:

### Community 71 - "metrics/[id]/route.ts"
Cohesion: 0.15
Nodes (11): DELETE(), dynamic, PUT(), RouteParams, dynamic, GET(), POST(), lib_server_db_createadminmetric (+3 more)

### Community 72 - "icon.tsx"
Cohesion: 0.33
Nodes (4): contentType, runtime, size, ref_next_og

### Community 73 - "2. PHASE GATES"
Cohesion: 0.33
Nodes (6): 2. PHASE GATES, A. Build, B. Functional Test, C. Security Review, D. Quality Review, E. Phase Approval

### Community 74 - "PHASE 15 — PRODUCTION DEPLOYMENT"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Environment, Infrastructure, Objective, PHASE 15 — PRODUCTION DEPLOYMENT, Pre-deployment Checklist

### Community 75 - "PHASE 2 — DESIGN SYSTEM & VISUAL FOUNDATION"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Objective, PHASE 2 — DESIGN SYSTEM & VISUAL FOUNDATION, Responsive Strategy, Tasks, Visual Direction

### Community 76 - "PHASE 3 — DATABASE & CONTENT ARCHITECTURE"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Core content domains, Objective, PHASE 3 — DATABASE & CONTENT ARCHITECTURE, Rules, Technology

### Community 77 - "PHASE 5 — ADMIN CMS"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Admin Areas, CMS Requirements, Important, Objective, PHASE 5 — ADMIN CMS

### Community 78 - "PHASE 7 — PUBLIC SITE SHELL"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Objective, PHASE 7 — PUBLIC SITE SHELL, Public Navigation, Rules, Tasks

### Community 79 - "PHASE 9 — PROJECTS & CASE STUDIES"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Important, Objective, PHASE 9 — PROJECTS & CASE STUDIES, Project Page Structure, Projects

### Community 80 - "PHASE 13 — TESTING & SECURITY HARDENING"
Cohesion: 0.33
Nodes (6): Acceptance Criteria, Functional Testing, Objective, PHASE 13 — TESTING & SECURITY HARDENING, Security Testing, Testing Stack

### Community 81 - "3. SECURITY DOCUMENT ANALYSIS PROTOCOL"
Cohesion: 0.33
Nodes (6): 3. SECURITY DOCUMENT ANALYSIS PROTOCOL, Step 1 — Identify the feature, Step 2 — Identify trust boundaries, Step 3 — Match against SECURITY.md, Step 4 — Design the secure implementation, Step 5 — Test the security boundary

### Community 82 - "57. TEST BEFORE DECLARING COMPLETE"
Cohesion: 0.33
Nodes (6): 57. TEST BEFORE DECLARING COMPLETE, Accessibility, Functional, Performance, Responsive, Security

### Community 83 - "Current projects"
Cohesion: 0.33
Nodes (6): 11.1 CRM — SR Enterprises, 11.2 Inventory Management Platform, 11.3 Campus Buddy, 11.4 Portfolio Website, 11. Projects Page, Current projects

### Community 85 - "PHASE 0 — PROJECT INITIALIZATION"
Cohesion: 0.40
Nodes (5): Acceptance Criteria, Objective, PHASE 0 — PROJECT INITIALIZATION, Rules, Tasks

### Community 86 - "PHASE 14 — PERFORMANCE & ACCESSIBILITY OPTIMIZATION"
Cohesion: 0.40
Nodes (5): Acceptance Criteria, Accessibility, Objective, Performance, PHASE 14 — PERFORMANCE & ACCESSIBILITY OPTIMIZATION

### Community 87 - "PHASE 1 — ARCHITECTURE & APPLICATION FOUNDATION"
Cohesion: 0.40
Nodes (5): Acceptance Criteria, Initial route structure, Objective, PHASE 1 — ARCHITECTURE & APPLICATION FOUNDATION, Tasks

### Community 88 - "PHASE 12 — SEO, ANALYTICS & DISCOVERABILITY"
Cohesion: 0.40
Nodes (5): Acceptance Criteria, Analytics, Objective, PHASE 12 — SEO, ANALYTICS & DISCOVERABILITY, SEO

### Community 89 - "PHASE 17 — DOCUMENTATION & HANDOVER"
Cohesion: 0.40
Nodes (5): Documentation, Documentation Consistency, Final Handover, Objective, PHASE 17 — DOCUMENTATION & HANDOVER

### Community 90 - "SR Enterprises"
Cohesion: 0.50
Nodes (4): 10. Experience Page, CRM — SR Enterprises, Inventory Management Platform, SR Enterprises

### Community 91 - "16. Contact Page"
Cohesion: 0.50
Nodes (4): 16. Contact Page, Contact message data, Contact submission flow, Required fields

### Community 92 - "19. Database Requirements"
Cohesion: 0.50
Nodes (4): 19. Database Requirements, Database, Persistence Requirement, Suggested collections

### Community 93 - "2. Product Goals"
Cohesion: 0.50
Nodes (4): 2.1 Primary Goals, 2.2 Secondary Goals, 2.3 Non-Goals, 2. Product Goals

### Community 94 - "33. Admin Messages Page"
Cohesion: 0.50
Nodes (4): 33. Admin Messages Page, Dashboard summary, Message detail, Message list

### Community 95 - "39. Testing Strategy"
Cohesion: 0.50
Nodes (4): 39. Testing Strategy, End-to-End Testing, Security Testing, Unit Testing

### Community 96 - "42. Success Metrics"
Cohesion: 0.50
Nodes (4): 42. Success Metrics, Operational, Professional, Technical

### Community 97 - "43. MVP Scope"
Cohesion: 0.50
Nodes (4): 43. MVP Scope, Admin, Infrastructure, Public

### Community 98 - "28. End-to-End Testing — Playwright"
Cohesion: 0.50
Nodes (4): 28. End-to-End Testing — Playwright, Admin, Public, Security

### Community 99 - "32. Rendering Strategy"
Cohesion: 0.50
Nodes (4): 32. Rendering Strategy, Prefer dynamic/server rendering for:, Prefer static/cached rendering for:, Revalidation

### Community 100 - "25. Security Requirements"
Cohesion: 0.67
Nodes (3): 25. Security Requirements, Application Security, Database Security

### Community 101 - "6. 3D & Motion Strategy"
Cohesion: 0.67
Nodes (3): 6.1 3D Concept, 6.2 Motion Rules, 6. 3D & Motion Strategy

### Community 102 - "5. XSS — CROSS-SITE SCRIPTING"
Cohesion: 0.67
Nodes (3): 5. XSS — CROSS-SITE SCRIPTING, Required protections, Stored XSS

### Community 103 - "74. FINAL SECURITY COMMANDMENT"
Cohesion: 0.67
Nodes (3): 74. FINAL SECURITY COMMANDMENT, End of Security Constitution, FINAL INSTRUCTION

### Community 104 - "13. Database — Supabase PostgreSQL (Approved Architecture)"
Cohesion: 0.67
Nodes (3): 13. Database — Supabase PostgreSQL (Approved Architecture), Application Connection, Important Architecture Rule

### Community 105 - "18. Authentication — Better Auth"
Cohesion: 0.67
Nodes (3): 18. Authentication — Better Auth, Initial Development Credentials, Security

### Community 106 - "19. Email — Resend"
Cohesion: 0.67
Nodes (3): 19. Email — Resend, Contact flow, Environment

### Community 107 - "20. Anti-Spam — Cloudflare Turnstile"
Cohesion: 0.67
Nodes (3): 20. Anti-Spam — Cloudflare Turnstile, Environment, Required flow

### Community 108 - "3. Framework — Next.js"
Cohesion: 0.67
Nodes (3): 3. Framework — Next.js, Architecture Preference, Role

### Community 109 - "9. 3D — Three.js"
Cohesion: 0.67
Nodes (3): 9. 3D — Three.js, Purpose, Rules

### Community 112 - "db.ts"
Cohesion: 0.08
Nodes (27): AdminDashboardPage(), dynamic, metadata, dynamic, GET(), POST(), dynamic, GET() (+19 more)

### Community 129 - "projects-manager.tsx"
Cohesion: 0.24
Nodes (7): AdminProjectsPage(), dynamic, metadata, ConfirmDialog(), ConfirmDialogProps, ProjectsManager(), ProjectsManagerProps

### Community 132 - "ResendEmailService"
Cohesion: 0.33
Nodes (3): IEmailService, escapeHtml(), ResendEmailService

### Community 133 - "@playwright/test"
Cohesion: 0.17
Nodes (6): @playwright/test, main(), measurePage(), MetricsReport, MOBILE_VIEWPORTS, PUBLIC_PAGES

### Community 134 - "useToast"
Cohesion: 0.13
Nodes (16): AdminProfilePage(), dynamic, metadata, ContactSettingsEditor(), ContactSettingsEditorProps, ProfileEditor(), ProfileEditorProps, SeoEditor() (+8 more)

### Community 135 - "media-manager.tsx"
Cohesion: 0.25
Nodes (7): AdminMediaPage(), dynamic, metadata, MediaManager(), MediaManagerProps, lib_server_db_getadminmedia, types_index_mediametadatadocument

### Community 136 - "site-content/route.ts"
Cohesion: 0.17
Nodes (10): AdminSiteContentPage(), dynamic, metadata, dynamic, GET(), PUT(), SiteContentEditor(), lib_server_db_getadminsitecontent (+2 more)

### Community 137 - "contact/route.ts"
Cohesion: 0.29
Nodes (6): contactApiSchema, dynamic, lib_server_db_savecontactmessage, lib_server_db_updatecontactmessagedelivery, emailService, sendContactNotification()

### Community 141 - "featured-highlights-section.tsx"
Cohesion: 0.17
Nodes (15): ACCENT_OPTIONS, FeaturedEditor(), FeaturedEditorProps, getBadgeIcon(), ITEM_TYPES, ACCENT_STYLES, AccentStyle, FeaturedCard() (+7 more)

### Community 142 - "server-only"
Cohesion: 0.21
Nodes (6): IDatabaseService, IVerificationService, CloudflareTurnstileService, turnstileService, verifyTurnstileToken(), server-only

### Community 143 - "zod"
Cohesion: 0.22
Nodes (6): publicEnv, publicEnvSchema, ServerEnv, serverEnvSchema, zod, contactApiSchema

### Community 144 - "types/index.ts"
Cohesion: 0.22
Nodes (6): ActionFailure, ActionResult, ActionSuccess, PaginatedResult, PaginationParams, types_index_actionresult

### Community 145 - "validations/common.ts"
Cohesion: 0.29
Nodes (5): idSchema, objectIdSchema, paginationSchema, searchFilterSchema, slugSchema

### Community 146 - "experience/[id]/route.ts"
Cohesion: 0.11
Nodes (19): AdminExperiencePage(), dynamic, metadata, AdminProfessionalTrackPage(), dynamic, metadata, DELETE(), dynamic (+11 more)

### Community 147 - "messages-manager.tsx"
Cohesion: 0.22
Nodes (10): AdminMessagesPage(), dynamic, metadata, dynamic, GET(), MessagesManager(), MessagesManagerProps, lib_server_db_getadmincontactmessages (+2 more)

### Community 148 - "react"
Cohesion: 0.08
Nodes (22): BackToTopButton(), BackToTopButtonProps, NavItem, PUBLIC_NAV_ITEMS, DEFAULT_HERO_IMAGE_OVERLAY, HeroQuoteOverlay(), HeroSection(), METRIC_ICONS (+14 more)

### Community 149 - "resume/upload/route.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, POST(), lib_server_db_createadminmediawithassociation, createAdminMediaWithAssociation(), BlobUploadResult, deleteBlob() (+11 more)

### Community 150 - "contact-settings/route.ts"
Cohesion: 0.18
Nodes (9): AdminContactSettingsPage(), dynamic, metadata, dynamic, GET(), PUT(), lib_server_db_getadmincontactsettings, lib_server_db_updateadmincontactsettings (+1 more)

### Community 151 - "project-form.tsx"
Cohesion: 0.29
Nodes (6): dynamic, metadata, NewProjectPage(), ProjectForm(), ProjectFormProps, types_index_projectdocument

### Community 152 - "supabase-adapter.ts"
Cohesion: 0.17
Nodes (12): applyWhere(), deleteMemoryRecords(), FilterableBuilder, getMemoryRecords(), GlobalAuthStore, globalStore, matchesWhere(), setMemoryRecord() (+4 more)

### Community 154 - "metrics-manager.tsx"
Cohesion: 0.25
Nodes (7): AdminMetricsPage(), dynamic, metadata, MetricsManager(), MetricsManagerProps, lib_server_db_getadminmetrics, types_index_metricdocument

### Community 155 - "hero-editor.tsx"
Cohesion: 0.22
Nodes (8): AdminHeroPage(), dynamic, metadata, HeroEditor(), HeroEditorProps, lib_server_db_getadminhero, types_index_herodocument, types_index_heroimageoverlay

### Community 156 - "opportunities-section.test.ts"
Cohesion: 0.16
Nodes (13): AdminOpportunitiesPage(), dynamic, metadata, dynamic, GET(), PUT(), OpportunitiesEditor(), lib_server_db_getadminopportunitiessection (+5 more)

### Community 157 - "server.ts"
Cohesion: 0.22
Nodes (4): createAdminClient(), ref_next_headers, @supabase/ssr, @supabase/supabase-js

### Community 159 - "resume-manager.tsx"
Cohesion: 0.25
Nodes (7): AdminResumePage(), dynamic, metadata, ResumeManager(), ResumeManagerProps, lib_server_db_getadminresumes, types_index_resumemetadatadocument

### Community 160 - "ref_playwright"
Cohesion: 0.09
Nodes (14): ref_node_fs, ref_playwright, envLocalPath, supabase, OUTPUT_DIR, VIEWPORTS, OUT_DIR, VIEWPORTS (+6 more)

### Community 161 - "bootstrap.ts"
Cohesion: 0.06
Nodes (36): AdminLayout(), AdminLayoutProps, dynamic, metadata, AdminLoginPage(), dynamic, LoginPageProps, metadata (+28 more)

### Community 163 - "empty-state.tsx"
Cohesion: 0.18
Nodes (10): AdminRevisionsPage(), dynamic, metadata, EmptyState(), EmptyStateProps, ActivityManagerProps, SerializedActivityLog, RevisionsManager() (+2 more)

## Knowledge Gaps
- **919 isolated node(s):** `metadata`, `metadata`, `metadata`, `metadata`, `metadata` (+914 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1103 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `requireAdminSession()` connect `requireAdminSession` to `projects-manager.tsx`, `useToast`, `media-manager.tsx`, `admin/certifications/page.tsx`, `site-content/route.ts`, `achievements-manager.tsx`, `withDatabaseErrorHandling`, `ref_next_server`, `resume/[id]/route.ts`, `experience/[id]/route.ts`, `messages-manager.tsx`, `page-heroes/route.ts`, `validations/models.ts`, `contact-settings/route.ts`, `project-form.tsx`, `achievements/[id]/route.ts`, `session.ts`, `metrics-manager.tsx`, `hero-editor.tsx`, `opportunities-section.test.ts`, `seo/route.ts`, `resume/upload/route.ts`, `resume-manager.tsx`, `certifications/[id]/route.ts`, `bootstrap.ts`, `empty-state.tsx`, `skills/route.ts`, `taxonomy-editor.tsx`, `featured/route.ts`, `metrics/[id]/route.ts`, `db.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `projects-manager.tsx`, `[slug]/page.tsx`, `design-system/page.tsx`, `PageHeroConfig`, `useToast`, `media-manager.tsx`, `cn`, `achievements-manager.tsx`, `SkillDocument`, `motion-wrapper.tsx`, `featured-highlights-section.tsx`, `messages-manager.tsx`, `seo.ts`, `project-form.tsx`, `opportunities-editor.tsx`, `hero-editor.tsx`, `ProjectDocument`, `metrics-manager.tsx`, `resume-manager.tsx`, `bootstrap.ts`, `package.json`, `empty-state.tsx`, `about-editor.tsx`, `types/models.ts`, `site-content-editor.tsx`, `taxonomy-editor.tsx`, `content.ts`, `error-boundary-view.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `react` to `projects-manager.tsx`, `[slug]/page.tsx`, `design-system/page.tsx`, `PageHeroConfig`, `useToast`, `media-manager.tsx`, `achievements-manager.tsx`, `SkillDocument`, `featured-highlights-section.tsx`, `motion-wrapper.tsx`, `messages-manager.tsx`, `project-form.tsx`, `opportunities-editor.tsx`, `hero-editor.tsx`, `ProjectDocument`, `metrics-manager.tsx`, `resume-manager.tsx`, `bootstrap.ts`, `package.json`, `empty-state.tsx`, `about-editor.tsx`, `types/models.ts`, `site-content-editor.tsx`, `taxonomy-editor.tsx`, `db.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `metadata`, `metadata`, `metadata` to the rest of the system?**
  _919 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DEVELOPMENT_RULES.md` be split into smaller, more focused modules?**
  _Cohesion score 0.02564102564102564 - nodes in this community are weakly interconnected._
- **Should `SECURITY.md` be split into smaller, more focused modules?**
  _Cohesion score 0.029411764705882353 - nodes in this community are weakly interconnected._
- **Should `[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09154437456324249 - nodes in this community are weakly interconnected._