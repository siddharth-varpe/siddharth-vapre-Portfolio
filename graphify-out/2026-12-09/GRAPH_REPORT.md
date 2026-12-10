# Graph Report - Portfolio  (2026-12-09)

## Corpus Check
- 302 files · ~468,208 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 2226 nodes · 5470 edges · 177 communities (136 shown, 41 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6130472`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DEVELOPMENT_RULES.md
- SECURITY.md
- ref_next_server
- session.ts
- useToast
- PageHeroConfig
- run-qa-suite.ts
- cn
- admin/certifications/page.tsx
- admin.ts
- db.ts
- PRD.md
- SkillDocument
- media/route.ts
- math
- isNeonConfigured
- motion/index.ts
- design-system/page.tsx
- page-heroes/route.ts
- TechStack.md
- validations/models.ts
- react
- [slug]/page.tsx
- download/route.ts
- achievements/[id]/route.ts
- bootstrap.ts
- resume/[id]/route.ts
- withDatabaseErrorHandling
- project-form.tsx
- about-editor.tsx
- 17. Admin CMS Requirements
- compilerOptions
- types/models.ts
- package.json
- DEVELOPMENT_PHASES.md
- 23. Technical Stack
- 31. APPROVED TECHNOLOGY STACK
- footer.tsx
- requireAdminSession
- 4. CROSS-PHASE SECURITY RULE
- 63. PRODUCTION SECURITY CHECKLIST
- skills/route.ts
- components_public_index_featuredprojectsslider
- PHASE 8 — HOME & CORE PUBLIC PAGES
- Design System Specification — Dark Systems / Technical Editorial
- dependencies
- devDependencies
- 3.1 Recruiters / Hiring Managers
- about-content.tsx
- taxonomy-editor.tsx
- opportunities-editor.tsx
- experience-page-view.tsx
- projects/[id]/route.ts
- hero-section.tsx
- lucide-react
- 61. TESTING SECURITY CONTROLS
- 37. Why This Stack
- server-only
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
- store.ts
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
- opportunities-section.test.ts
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
- getStore
- (public)/page.tsx
- admin/skills/page.tsx
- certifications/[id]/route.ts
- client.ts
- @playwright/test
- featured-highlights-section.tsx
- experience-manager.tsx
- seo/route.ts
- skills-manager.tsx
- server-only.ts
- projects/route.ts
- featured/route.ts
- taxonomy/route.ts
- about/route.ts
- zod
- navbar.tsx
- CertificationDocument
- actions.ts
- error-boundary-view.tsx
- resume/upload/route.ts
- contact/route.ts
- site-content-editor.tsx
- ref_better_auth_core_db_adapter
- ref_fs
- deleteContactMessage
- ref_next_link
- resend.ts
- turnstile.ts
- pil
- validations/common.ts
- ref_node_path
- page-hero-editor.tsx
- sys
- lib_server_db_getpublishedabout
- lib_server_db_getpublishedachievements
- lib_server_db_getpublishedcertifications
- IStorageService
- lib_server_db_getpublishedcontactsettings
- next.config.ts
- lib_server_db_getpublishedexperience
- lib_server_db_getpublishedhero
- lib_server_db_getpublishedmetrics
- lib_server_db_getpublishedprofile
- lib_server_db_getpublishedprojects
- lib_server_db_getpublishedseo
- lib_server_db_getpublishedsitecontent
- lib_server_db_getpublishedskills

## God Nodes (most connected - your core abstractions)
1. `requireAdminSession()` - 179 edges
2. `react` - 111 edges
3. `withDatabaseErrorHandling()` - 91 edges
4. `cn()` - 88 edges
5. `getStore()` - 85 edges
6. `isNeonConfigured()` - 77 edges
7. `lucide-react` - 75 edges
8. `logAdminActivity()` - 48 edges
9. `useToast()` - 43 edges
10. `ProjectDocument` - 37 edges

## Surprising Connections (you probably didn't know these)
- `NewProjectPage()` --calls--> `requireAdminSession()`  [EXTRACTED]
  app/admin/projects/new/page.tsx → lib/server/auth/session.ts
- `GET()` --calls--> `requireAdminSession()`  [EXTRACTED]
  app/api/admin/test-protected/route.ts → lib/server/auth/session.ts
- `GET()` --calls--> `getActiveResume`  [EXTRACTED]
  app/api/resume/download/route.ts → lib/server/db/repositories/content.ts
- `sitemap()` --calls--> `getPublishedProjects`  [EXTRACTED]
  app/sitemap.ts → lib/server/db/repositories/content.ts
- `ContactSettingsEditorProps` --references--> `ContactSettingsDocument`  [EXTRACTED]
  components/admin/editors/contact-settings-editor.tsx → types/models.ts

## Import Cycles
- None detected.

## Communities (177 total, 41 thin omitted)

### Community 0 - "DEVELOPMENT_RULES.md"
Cohesion: 0.03
Nodes (76): 10. RESPONSIVE QUALITY, 11. ACCESSIBILITY IS NOT OPTIONAL, 12. PERFORMANCE IS A FEATURE, 13. 3D MUST HAVE A PURPOSE, 14. PROGRESSIVE 3D, 15. ANIMATION RULES, 16. NO FAKE CONTENT, 17. METRICS MUST BE REAL (+68 more)

### Community 1 - "SECURITY.md"
Cohesion: 0.03
Nodes (66): 10. BROKEN PASSWORD RESET, 11. WEAK SESSION MANAGEMENT, 12. JWT SECRETS, 13. PERMISSIVE CORS, 14. RATE LIMITS, 15. EXPOSED ENVIRONMENT VARIABLES, 16. DEFAULT CREDENTIALS, 17. UNSIGNED WEBHOOKS (+58 more)

### Community 2 - "ref_next_server"
Cohesion: 0.10
Nodes (16): dynamic, GET(), DELETE(), dynamic, RouteParams, DELETE(), dynamic, RouteParams (+8 more)

### Community 3 - "session.ts"
Cohesion: 0.10
Nodes (18): AdminProfilePage(), dynamic, metadata, dynamic, GET(), PUT(), GET(), POST() (+10 more)

### Community 4 - "useToast"
Cohesion: 0.06
Nodes (50): AdminActivityPage(), dynamic, metadata, ConfirmDialog(), ConfirmDialogProps, ContactSettingsEditor(), ContactSettingsEditorProps, HeroEditor() (+42 more)

### Community 5 - "PageHeroConfig"
Cohesion: 0.16
Nodes (28): DynamicHeroProps, HeroCtaButton(), HeroCtaProps, ConversionHeroProps, ConversionHeroVariant(), CredentialsHeroProps, CredentialsHeroVariant(), EditorialHeroProps (+20 more)

### Community 6 - "run-qa-suite.ts"
Cohesion: 0.48
Nodes (6): checkRoute(), fetchRoute(), main(), results, runTest(), TestResult

### Community 7 - "cn"
Cohesion: 0.08
Nodes (32): PageIntro(), PageIntroProps, BadgeProps, components_ui_index_displayheadline, components_ui_index_monotext, Link(), LinkProps, MetadataItem() (+24 more)

### Community 8 - "admin/certifications/page.tsx"
Cohesion: 0.26
Nodes (11): AdminCertificationsPage(), dynamic, metadata, AdminDistinctionsPage(), dynamic, metadata, lib_server_db_getadmincertifications, lib_server_db_getadmindistinctionssection (+3 more)

### Community 9 - "admin.ts"
Cohesion: 0.07
Nodes (62): neonQueryOne(), AboutRow, AchievementRow, ActivityLogRow, CertificationRow, ContactMessageRow, ContactSettingsRow, ExperienceRow (+54 more)

### Community 10 - "db.ts"
Cohesion: 0.07
Nodes (25): AdminContactSettingsPage(), dynamic, metadata, AdminMessagesPage(), dynamic, metadata, AdminRevisionsPage(), dynamic (+17 more)

### Community 11 - "PRD.md"
Cohesion: 0.06
Nodes (34): 12. Project Case Study Requirements, 14. Achievements Page, 15. Certifications Page, 18. Authentication Requirements, 1. Product Overview, 20. Media Storage, 21. Email Requirements, 22. Anti-Spam & Abuse Prevention (+26 more)

### Community 12 - "SkillDocument"
Cohesion: 0.16
Nodes (21): SkillsManagerProps, DynamicOrbit(), DynamicOrbitProps, SkillsApproachBanner(), SkillsApproachBannerProps, CATEGORY_ICON_MAP, SkillsCategoryGrid(), SkillsCategoryGridProps (+13 more)

### Community 13 - "media/route.ts"
Cohesion: 0.21
Nodes (10): AdminMediaPage(), dynamic, metadata, dynamic, GET(), POST(), lib_server_db_createadminmedia, lib_server_db_getadminmedia (+2 more)

### Community 15 - "isNeonConfigured"
Cohesion: 0.24
Nodes (33): invalidatePortfolioCache(), isNeonConfigured(), neonDeleteBy(), neonInsert(), mapAchievementFromDb(), createAdminAchievement(), createAdminCertification(), createAdminExperience() (+25 more)

### Community 16 - "motion/index.ts"
Cohesion: 0.18
Nodes (16): AnimatedDivider(), AnimatedDividerProps, HoverCardProps, RevealProps, ScrollFloatProps, SpotlightCardProps, StaggerGroupProps, StaggerItemProps (+8 more)

### Community 17 - "design-system/page.tsx"
Cohesion: 0.08
Nodes (31): metadata, AdminPanelProps, LoginFormProps, Button, ButtonProps, Checkbox, CheckboxProps, FormErrorText() (+23 more)

### Community 18 - "page-heroes/route.ts"
Cohesion: 0.19
Nodes (11): AdminPageHeroesPage(), dynamic, metadata, dynamic, GET(), PUT(), updatePageHeroBodySchema, lib_server_db_getadminpageheroes (+3 more)

### Community 19 - "TechStack.md"
Cohesion: 0.08
Nodes (24): 10. React Three Fiber, 11. @react-three/drei, 14. Supabase Client & PostgreSQL Integration Layer, 16. Validation — Zod, 17. Forms — React Hook Form, 1. Stack Philosophy, 22. Images — Next/Image, 24. Version Control — Git + GitHub (+16 more)

### Community 20 - "validations/models.ts"
Cohesion: 0.05
Nodes (43): dynamic, GET(), PUT(), dynamic, POST(), getAdminFooterSection(), getPublishedAboutSection(), getPublishedFooterSection() (+35 more)

### Community 21 - "react"
Cohesion: 0.11
Nodes (21): app_globals, helveticaFallback, metadata, RootLayout(), viewport, metadata, metadata, dynamic (+13 more)

### Community 22 - "[slug]/page.tsx"
Cohesion: 0.13
Nodes (32): metadata, metadata, metadata, generateMetadata(), ProjectPageProps, ContactForm(), FieldErrors, FormState (+24 more)

### Community 23 - "download/route.ts"
Cohesion: 0.18
Nodes (6): dynamic, GET(), lib_server_db_getactiveresume, ref_node_fs_promises, VIEWPORTS, VIEWPORTS

### Community 24 - "achievements/[id]/route.ts"
Cohesion: 0.11
Nodes (15): AdminAchievementsPage(), dynamic, metadata, DELETE(), dynamic, PUT(), RouteParams, dynamic (+7 more)

### Community 25 - "bootstrap.ts"
Cohesion: 0.05
Nodes (45): AdminLayout(), AdminLayoutProps, dynamic, metadata, AdminLoginPage(), dynamic, LoginPageProps, metadata (+37 more)

### Community 26 - "resume/[id]/route.ts"
Cohesion: 0.09
Nodes (18): AdminResumePage(), dynamic, metadata, dynamic, POST(), RouteParams, DELETE(), dynamic (+10 more)

### Community 27 - "withDatabaseErrorHandling"
Cohesion: 0.20
Nodes (22): AdminSkillsPage(), withDatabaseErrorHandling(), mapSkillCategoryFromDb(), mapSkillFromDb(), getAdminSiteContent(), getAdminSkillCategories(), getAdminSkills(), updateAdminAboutSection() (+14 more)

### Community 28 - "project-form.tsx"
Cohesion: 0.33
Nodes (5): dynamic, metadata, NewProjectPage(), ProjectForm(), ProjectFormProps

### Community 29 - "about-editor.tsx"
Cohesion: 0.19
Nodes (11): AboutEditorProps, TabKey, DEFAULT_ABOUT_SECTION, types_index_aboutdocument, types_index_aboutmetricitem, types_index_aboutpillaritem, types_index_abouttimelineitem, AboutMetricItem (+3 more)

### Community 30 - "17. Admin CMS Requirements"
Cohesion: 0.11
Nodes (19): 17. Admin CMS Requirements, About, Account & Security, Achievements, Activity Log, Certifications, Contact & Socials, Dashboard (+11 more)

### Community 31 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 32 - "types/models.ts"
Cohesion: 0.09
Nodes (27): ACCENT_OPTIONS, FeaturedEditor(), FeaturedEditorProps, getBadgeIcon(), ITEM_TYPES, FeaturedHighlightsSection(), DEFAULT_FEATURED_SECTION, AuditableEntity (+19 more)

### Community 33 - "package.json"
Cohesion: 0.08
Nodes (23): name, private, version, eslint, eslint-config-next, jsdom, motion, @neondatabase/serverless (+15 more)

### Community 34 - "DEVELOPMENT_PHASES.md"
Cohesion: 0.12
Nodes (14): 0. PURPOSE OF THIS DOCUMENT, 10. PHASE COMPLETION REPORT, 11. FINAL DEFINITION OF COMPLETE, 12. FINAL ANTIGRAVITY EXECUTION PRINCIPLE, 1. SOURCE-OF-TRUTH HIERARCHY, 3. GLOBAL DEVELOPMENT SEQUENCE, 5. DEPENDENCY RULE, 6. USER-PROVIDED ASSET DEPENDENCIES (+6 more)

### Community 35 - "23. Technical Stack"
Cohesion: 0.12
Nodes (16): 23. Technical Stack, 3D, Analytics / Monitoring, Animation, Anti-Spam, Authentication, Core, Database (+8 more)

### Community 36 - "31. APPROVED TECHNOLOGY STACK"
Cohesion: 0.14
Nodes (14): 31. APPROVED TECHNOLOGY STACK, 3D, Analytics, Anti-spam, Authentication, Core, Data, Deployment (+6 more)

### Community 37 - "footer.tsx"
Cohesion: 0.21
Nodes (7): PublicLayoutProps, revalidate, BackToTopButton(), BackToTopButtonProps, PublicFooter(), components_public_index_publicfooter, components_public_index_publicnavbar

### Community 38 - "requireAdminSession"
Cohesion: 0.05
Nodes (43): AdminExperiencePage(), dynamic, metadata, AdminHeroPage(), dynamic, metadata, AdminProfessionalTrackPage(), dynamic (+35 more)

### Community 39 - "4. CROSS-PHASE SECURITY RULE"
Cohesion: 0.15
Nodes (13): 4. CROSS-PHASE SECURITY RULE, Phase 1, Phase 10, Phase 11, Phase 12, Phase 13, Phase 15–16, Phase 3 (+5 more)

### Community 40 - "63. PRODUCTION SECURITY CHECKLIST"
Cohesion: 0.15
Nodes (13): 63. PRODUCTION SECURITY CHECKLIST, API, Authentication, Authorization, CSRF, Deployment, Logs, Secrets (+5 more)

### Community 41 - "skills/route.ts"
Cohesion: 0.14
Nodes (12): DELETE(), dynamic, PUT(), RouteParams, dynamic, GET(), POST(), lib_server_db_createadminskill (+4 more)

### Community 43 - "PHASE 8 — HOME & CORE PUBLIC PAGES"
Cohesion: 0.17
Nodes (12): About, Acceptance Criteria, Achievements, Approved Hero Direction, Certifications, Experience, Home, Objective (+4 more)

### Community 44 - "Design System Specification — Dark Systems / Technical Editorial"
Cohesion: 0.17
Nodes (11): 1. Locked Visual Direction: Dark Systems / Technical Editorial, 2. Locked Core Principles, 3. Design Tokens, 4. Typography Hierarchy, 5. Layout Primitives, 6. Accessibility & Security Gates, Atmospheric Attributes:, Color System (+3 more)

### Community 45 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, better-auth, lucide-react, motion, @neondatabase/serverless, next, pg, react (+5 more)

### Community 46 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, jsdom, @playwright/test, postcss, tailwindcss (+11 more)

### Community 47 - "3.1 Recruiters / Hiring Managers"
Cohesion: 0.17
Nodes (12): 3.1 Recruiters / Hiring Managers, 3.2 Freelance / Client Prospects, 3.3 Portfolio Administrator — Siddharth, 3. Target Users, Need, Need, Need, Success condition (+4 more)

### Community 48 - "about-content.tsx"
Cohesion: 0.11
Nodes (13): Reveal(), ScrollFloat(), StaggerGroup(), StaggerItem(), AboutContent(), OpenForOpportunitiesSectionProps, SkillsDotGrid(), TechnicalTaxonomySectionProps (+5 more)

### Community 49 - "taxonomy-editor.tsx"
Cohesion: 0.19
Nodes (11): ACCENT_OPTIONS, MOBILE_VISIBILITY_OPTIONS, OPACITY_OPTIONS, POPULAR_SKILL_ICONS, POSITION_OPTIONS, SECTION_ICON_OPTIONS, TaxonomyEditorProps, TechnicalTaxonomySection() (+3 more)

### Community 50 - "opportunities-editor.tsx"
Cohesion: 0.36
Nodes (6): BADGE_ICONS, OpportunitiesEditorProps, OpenForOpportunitiesSection(), DEFAULT_OPPORTUNITIES_SECTION, OpportunitiesSectionConfig, OpportunityBadge

### Community 51 - "experience-page-view.tsx"
Cohesion: 0.20
Nodes (11): ExperienceHero(), ExperienceHeroProps, ExperiencePageView(), LocationCard(), LocationCardProps, ICON_STYLES, OperationalEvidenceSection(), OperationalEvidenceSectionProps (+3 more)

### Community 52 - "projects/[id]/route.ts"
Cohesion: 0.14
Nodes (15): dynamic, EditProjectPage(), EditProjectPageProps, metadata, DELETE(), dynamic, GET(), PUT() (+7 more)

### Community 53 - "hero-section.tsx"
Cohesion: 0.22
Nodes (9): FOCUS_AREAS, HeroDotGrid(), HeroPortraitFrame(), HeroSection(), HeroSectionProps, PILLARS, SOCIAL_LINKS, InstagramIcon() (+1 more)

### Community 54 - "lucide-react"
Cohesion: 0.13
Nodes (21): FeaturedProjectsSliderProps, AnimatedProjectCard(), AnimatedProjectCardProps, CardPositionState, ProjectsExplorerProps, ProjectCard(), ProjectCardProps, getProjectDisplayImage() (+13 more)

### Community 55 - "61. TESTING SECURITY CONTROLS"
Cohesion: 0.20
Nodes (10): 61. TESTING SECURITY CONTROLS, API authorization, Authentication, Authorization, CSRF, File uploads, Input, Rate limits (+2 more)

### Community 56 - "37. Why This Stack"
Cohesion: 0.20
Nodes (10): 37. Why This Stack, Better Auth, Next.js + TypeScript, Resend, Supabase PostgreSQL, Three.js + React Three Fiber, Turnstile, Vercel Blob (+2 more)

### Community 57 - "server-only"
Cohesion: 0.47
Nodes (3): DatabaseError, handleDatabaseError(), server-only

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
Cohesion: 0.11
Nodes (15): AdminMetricsPage(), dynamic, metadata, DELETE(), dynamic, PUT(), RouteParams, dynamic (+7 more)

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

### Community 84 - "store.ts"
Cohesion: 0.13
Nodes (27): AboutContentProps, data_portfolio_seed_data, DEFAULT_SKILL_CATEGORIES, DEFAULT_SKILLS_PAGE_SETTINGS, DashboardStats, assignIds(), ensureDates(), initializeStore() (+19 more)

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

### Community 112 - "opportunities-section.test.ts"
Cohesion: 0.16
Nodes (13): AdminOpportunitiesPage(), dynamic, metadata, dynamic, GET(), PUT(), OpportunitiesEditor(), lib_server_db_getadminopportunitiessection (+5 more)

### Community 128 - "getStore"
Cohesion: 0.18
Nodes (24): neonUpsert(), mapMetricFromDb(), mapProjectFromDb(), fetchAdminSingleton(), getAdminAbout(), getAdminActivityLogs(), getAdminContactSettings(), getAdminHero() (+16 more)

### Community 129 - "(public)/page.tsx"
Cohesion: 0.09
Nodes (47): AboutPage(), AchievementsPage(), CertificationsPage(), ContactPage(), ExperiencePage(), metadata, HomePage(), metadata (+39 more)

### Community 130 - "admin/skills/page.tsx"
Cohesion: 0.08
Nodes (21): dynamic, metadata, DELETE(), dynamic, PUT(), RouteParams, dynamic, GET() (+13 more)

### Community 131 - "certifications/[id]/route.ts"
Cohesion: 0.15
Nodes (11): DELETE(), dynamic, PUT(), RouteParams, dynamic, GET(), POST(), lib_server_db_createadmincertification (+3 more)

### Community 132 - "client.ts"
Cohesion: 0.18
Nodes (15): CACHE_REVALIDATE_SECONDS, getNeonConnectionString(), getNeonPool(), getNeonSql(), neonQuery(), neonUpdateBy(), PORTFOLIO_CACHE_TAG, sanitizeIdentifier() (+7 more)

### Community 133 - "@playwright/test"
Cohesion: 0.17
Nodes (6): @playwright/test, main(), measurePage(), MetricsReport, MOBILE_VIEWPORTS, PUBLIC_PAGES

### Community 134 - "featured-highlights-section.tsx"
Cohesion: 0.40
Nodes (5): HoverCard(), FeaturedCard(), FeaturedDotGrid(), FeaturedHighlightsSectionProps, getBadgeIcon()

### Community 135 - "experience-manager.tsx"
Cohesion: 0.15
Nodes (23): ExperienceManager(), ExperienceManagerProps, ExperienceCard(), ExperienceCardProps, renderHighlightedText(), ExperiencePageViewProps, ExperienceTimeline(), ExperienceTimelineProps (+15 more)

### Community 136 - "seo/route.ts"
Cohesion: 0.18
Nodes (9): AdminSeoPage(), dynamic, metadata, dynamic, GET(), PUT(), lib_server_db_getadminseo, lib_server_db_updateadminseo (+1 more)

### Community 137 - "skills-manager.tsx"
Cohesion: 0.21
Nodes (9): SkillsManager(), StackAppliedCardProps, FeaturedProjectCard(), FeaturedProjectCardProps, getTechBadgeClass(), TECH_STYLES, TechStyle, TechIcon() (+1 more)

### Community 140 - "projects/route.ts"
Cohesion: 0.17
Nodes (10): AdminProjectsPage(), dynamic, metadata, dynamic, GET(), POST(), lib_server_db_createadminproject, lib_server_db_getadminprojects (+2 more)

### Community 141 - "featured/route.ts"
Cohesion: 0.24
Nodes (9): AdminFeaturedPage(), dynamic, metadata, dynamic, GET(), PUT(), lib_server_db_getadminfeaturedsection, getAdminFeaturedSection() (+1 more)

### Community 142 - "taxonomy/route.ts"
Cohesion: 0.21
Nodes (10): AdminTaxonomyPage(), dynamic, metadata, dynamic, GET(), PUT(), TaxonomyEditor(), lib_server_db_getadmintechnicaltaxonomy (+2 more)

### Community 143 - "about/route.ts"
Cohesion: 0.12
Nodes (16): AdminAboutPage(), dynamic, metadata, dynamic, GET(), PUT(), dynamic, GET() (+8 more)

### Community 144 - "zod"
Cohesion: 0.22
Nodes (6): publicEnv, publicEnvSchema, ServerEnv, serverEnvSchema, zod, contactApiSchema

### Community 145 - "navbar.tsx"
Cohesion: 0.32
Nodes (4): NavItem, PUBLIC_NAV_ITEMS, PublicNavbar(), ThemeToggle()

### Community 146 - "CertificationDocument"
Cohesion: 0.38
Nodes (6): CertificationsManagerProps, VerifiedDistinctionsSectionProps, DEFAULT_DISTINCTIONS_SECTION, CertificationDocument, DistinctionMetrics, DistinctionsSectionConfig

### Community 147 - "actions.ts"
Cohesion: 0.22
Nodes (6): ActionFailure, ActionResult, ActionSuccess, PaginatedResult, PaginationParams, types_index_actionresult

### Community 149 - "resume/upload/route.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, POST(), lib_server_db_createadminmediawithassociation, createAdminMediaWithAssociation(), BlobUploadResult, deleteBlob() (+11 more)

### Community 150 - "contact/route.ts"
Cohesion: 0.18
Nodes (14): contactApiSchema, dynamic, POST(), lib_server_db_savecontactmessage, lib_server_db_updatecontactmessagedelivery, checkRateLimit(), cleanupStaleEntries(), hashClientIp() (+6 more)

### Community 151 - "site-content-editor.tsx"
Cohesion: 0.43
Nodes (5): SiteContentEditorProps, DEFAULT_FOOTER_SECTION, PublishedFooterData, FooterSectionConfig, SiteContentDocument

### Community 154 - "deleteContactMessage"
Cohesion: 0.50
Nodes (5): PATCH(), mapContactMessageFromDb(), deleteContactMessage(), getAdminContactMessages(), updateContactMessageStatus()

### Community 155 - "ref_next_link"
Cohesion: 0.50
Nodes (3): SpotlightCard(), FeaturedProjectsSlider(), ref_next_link

### Community 156 - "resend.ts"
Cohesion: 0.21
Nodes (5): IDatabaseService, IEmailService, emailService, escapeHtml(), ResendEmailService

### Community 157 - "turnstile.ts"
Cohesion: 0.32
Nodes (4): IVerificationService, CloudflareTurnstileService, turnstileService, verifyTurnstileToken()

### Community 159 - "validations/common.ts"
Cohesion: 0.29
Nodes (5): idSchema, objectIdSchema, paginationSchema, searchFilterSchema, slugSchema

### Community 160 - "ref_node_path"
Cohesion: 0.08
Nodes (19): ref_node_fs, ref_node_path, ref_playwright, @vitejs/plugin-react, ref_vitest_config, OUTPUT_DIR, VIEWPORTS, AFTER_MOBILE_DIR (+11 more)

### Community 161 - "page-hero-editor.tsx"
Cohesion: 0.33
Nodes (5): HERO_VARIANTS, PAGE_KEYS, PageHeroEditor(), PageHeroEditorProps, HeroVariant

## Knowledge Gaps
- **919 isolated node(s):** `metadata`, `metadata`, `metadata`, `metadata`, `metadata` (+914 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1100 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `(public)/page.tsx`, `useToast`, `PageHeroConfig`, `featured-highlights-section.tsx`, `cn`, `experience-manager.tsx`, `skills-manager.tsx`, `admin.ts`, `SkillDocument`, `motion/index.ts`, `design-system/page.tsx`, `navbar.tsx`, `error-boundary-view.tsx`, `[slug]/page.tsx`, `site-content-editor.tsx`, `bootstrap.ts`, `ref_next_link`, `project-form.tsx`, `about-editor.tsx`, `types/models.ts`, `page-hero-editor.tsx`, `package.json`, `footer.tsx`, `about-content.tsx`, `taxonomy-editor.tsx`, `opportunities-editor.tsx`, `experience-page-view.tsx`, `hero-section.tsx`, `lucide-react`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Why does `requireAdminSession()` connect `requireAdminSession` to `admin/skills/page.tsx`, `session.ts`, `useToast`, `ref_next_server`, `certifications/[id]/route.ts`, `admin/certifications/page.tsx`, `seo/route.ts`, `db.ts`, `projects/route.ts`, `featured/route.ts`, `media/route.ts`, `about/route.ts`, `taxonomy/route.ts`, `page-heroes/route.ts`, `validations/models.ts`, `resume/upload/route.ts`, `achievements/[id]/route.ts`, `bootstrap.ts`, `resume/[id]/route.ts`, `withDatabaseErrorHandling`, `project-form.tsx`, `deleteContactMessage`, `skills/route.ts`, `projects/[id]/route.ts`, `metrics/[id]/route.ts`, `opportunities-section.test.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Why does `server-only` connect `server-only` to `package.json`, `session.ts`, `client.ts`, `admin.ts`, `db.ts`, `actions.ts`, `store.ts`, `resume/upload/route.ts`, `contact/route.ts`, `bootstrap.ts`, `resend.ts`, `turnstile.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `metadata`, `metadata`, `metadata` to the rest of the system?**
  _919 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DEVELOPMENT_RULES.md` be split into smaller, more focused modules?**
  _Cohesion score 0.02564102564102564 - nodes in this community are weakly interconnected._
- **Should `SECURITY.md` be split into smaller, more focused modules?**
  _Cohesion score 0.029411764705882353 - nodes in this community are weakly interconnected._
- **Should `ref_next_server` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._