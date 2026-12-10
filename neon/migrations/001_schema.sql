-- ==============================================================================
-- 001_schema.sql
-- Consolidated Neon Serverless PostgreSQL Schema & High-Performance Indexes
-- Includes Portfolio CMS tables, Better Auth tables, and normalized relations.
-- ==============================================================================

-- 1. Profiles (Singleton developer profile)
CREATE TABLE IF NOT EXISTS public.profiles (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    location TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    photo_url TEXT,
    avatar_url TEXT,
    availability TEXT NOT NULL DEFAULT 'available',
    tagline TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Heroes (Hero section content)
CREATE TABLE IF NOT EXISTS public.heroes (
    id TEXT PRIMARY KEY,
    eyebrow TEXT NOT NULL,
    name TEXT NOT NULL,
    headline TEXT NOT NULL,
    description TEXT NOT NULL,
    cta_label TEXT NOT NULL,
    cta_url TEXT NOT NULL,
    supporting_text TEXT,
    image_overlay JSONB DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Abouts (About narrative & pillars)
CREATE TABLE IF NOT EXISTS public.abouts (
    id TEXT PRIMARY KEY,
    about_description TEXT,
    primary_description TEXT NOT NULL DEFAULT '',
    supporting_description TEXT,
    philosophy TEXT,
    interests JSONB DEFAULT '[]'::jsonb,
    cards JSONB DEFAULT '[]'::jsonb,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Dynamic Skill Categories
CREATE TABLE IF NOT EXISTS public.skill_categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    accent TEXT DEFAULT 'blue',
    display_order INTEGER NOT NULL DEFAULT 0,
    enabled BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Skills (Dynamic technical competencies)
CREATE TABLE IF NOT EXISTS public.skills (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    level TEXT CHECK (level IS NULL OR level IN ('Proficient', 'Advanced', 'Familiar')),
    years INTEGER DEFAULT 0,
    proficiency INTEGER DEFAULT 0,
    years_of_experience INTEGER DEFAULT 0,
    featured BOOLEAN NOT NULL DEFAULT false,
    orbit_enabled BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Experiences (Career timeline & Professional Track)
CREATE TABLE IF NOT EXISTS public.experiences (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL DEFAULT 'work' CHECK (type IN ('work', 'education', 'achievement', 'project', 'other')),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    company_url TEXT,
    company_logo_url TEXT,
    company_logo_path TEXT,
    company_website TEXT,
    employment_type TEXT NOT NULL DEFAULT 'Full-time',
    work_mode TEXT DEFAULT 'Hybrid' CHECK (work_mode IN ('On-site', 'Hybrid', 'Remote')),
    location TEXT NOT NULL DEFAULT '',
    start_date TEXT NOT NULL,
    end_date TEXT,
    current BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL DEFAULT '',
    responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
    achievements JSONB DEFAULT '[]'::jsonb,
    technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
    metrics JSONB DEFAULT '[]'::jsonb,
    highlights JSONB DEFAULT '[]'::jsonb,
    cta_label TEXT DEFAULT 'Full Timeline',
    cta_url TEXT DEFAULT '/experience',
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Experience Highlights (Normalized relational highlights)
CREATE TABLE IF NOT EXISTS public.experience_highlights (
    id TEXT PRIMARY KEY,
    experience_id TEXT NOT NULL REFERENCES public.experiences(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    work_type TEXT NOT NULL DEFAULT 'other',
    metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
    technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
    display_order INTEGER NOT NULL DEFAULT 0,
    enabled BOOLEAN NOT NULL DEFAULT true,
    destination_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Projects (Case studies)
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    short_description TEXT,
    summary TEXT,
    full_description TEXT,
    description TEXT,
    category TEXT DEFAULT 'Full Stack',
    year TEXT,
    role TEXT,
    problem TEXT,
    objective TEXT,
    solution TEXT,
    architecture_summary TEXT,
    architecture_overview TEXT,
    implementation JSONB NOT NULL DEFAULT '[]'::jsonb,
    decisions JSONB NOT NULL DEFAULT '[]'::jsonb,
    challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
    impact JSONB NOT NULL DEFAULT '[]'::jsonb,
    outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,
    metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
    technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
    tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
    roles JSONB NOT NULL DEFAULT '[]'::jsonb,
    github_url TEXT,
    live_demo_url TEXT,
    live_url TEXT,
    demo_url TEXT,
    media JSONB DEFAULT '[]'::jsonb,
    screenshots JSONB DEFAULT '[]'::jsonb,
    diagram_urls JSONB DEFAULT '[]'::jsonb,
    cover_image TEXT,
    cover_image_url TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Achievements (Awards & distinctions)
CREATE TABLE IF NOT EXISTS public.achievements (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    organization TEXT NOT NULL DEFAULT '',
    rank TEXT,
    date TEXT,
    year TEXT,
    description TEXT NOT NULL DEFAULT '',
    certificate_url TEXT,
    verification_url TEXT,
    award_url TEXT,
    impact TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Certifications (Verified credentials & distinctions)
CREATE TABLE IF NOT EXISTS public.certifications (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT,
    issuer TEXT NOT NULL,
    credential_type TEXT DEFAULT 'certification',
    date TEXT,
    issue_date TEXT,
    expiry_date TEXT,
    expiration_date TEXT,
    credential_id TEXT,
    credential_url TEXT,
    verification_url TEXT,
    certificate_url TEXT,
    image_path TEXT,
    description TEXT,
    skills JSONB DEFAULT '[]'::jsonb,
    tags JSONB DEFAULT '[]'::jsonb,
    rank TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Metrics (Quantifiable engineering impact stats)
CREATE TABLE IF NOT EXISTS public.metrics (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    suffix TEXT,
    prefix TEXT,
    description TEXT,
    supporting_text TEXT,
    context TEXT,
    icon TEXT,
    evidence_note TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Contact Settings (Public links & availability)
CREATE TABLE IF NOT EXISTS public.contact_settings (
    id TEXT PRIMARY KEY,
    email TEXT,
    recipient_email TEXT,
    availability_status TEXT,
    availability_notice TEXT,
    preferred_contact_method TEXT,
    linkedin_url TEXT NOT NULL DEFAULT '',
    github_url TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    cta_destination TEXT NOT NULL DEFAULT '',
    social_links JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Resumes (Versioned resume metadata)
CREATE TABLE IF NOT EXISTS public.resumes (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    storage_url TEXT NOT NULL,
    storage_key TEXT,
    size_bytes INTEGER,
    file_size_bytes INTEGER,
    mime_type TEXT,
    version TEXT NOT NULL DEFAULT '1.0',
    active BOOLEAN NOT NULL DEFAULT false,
    archived BOOLEAN NOT NULL DEFAULT false,
    download_enabled BOOLEAN NOT NULL DEFAULT true,
    upload_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Media (Uploaded asset metadata)
CREATE TABLE IF NOT EXISTS public.media (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    storage_url TEXT NOT NULL,
    storage_key TEXT,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    dimensions JSONB,
    category TEXT NOT NULL CHECK (category IN ('project', 'profile', 'certificate', 'achievement', 'resume', 'general')),
    visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
    associated_content_type TEXT CHECK (associated_content_type IS NULL OR associated_content_type IN ('profile', 'project', 'achievement', 'certification')),
    associated_content_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. SEO Metadata
CREATE TABLE IF NOT EXISTS public.seo (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    author TEXT NOT NULL,
    og_title TEXT,
    og_description TEXT,
    og_image_url TEXT,
    canonical_url TEXT NOT NULL,
    no_index BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Site Content (Global CMS section configs)
CREATE TABLE IF NOT EXISTS public.site_content (
    id TEXT PRIMARY KEY,
    footer_text TEXT NOT NULL DEFAULT '',
    copyright TEXT NOT NULL DEFAULT '',
    global_cta JSONB NOT NULL DEFAULT '{}'::jsonb,
    loading_message TEXT,
    empty_state_message TEXT,
    not_found_message TEXT,
    page_heroes JSONB DEFAULT '{}'::jsonb,
    featured_section JSONB DEFAULT '{}'::jsonb,
    technical_taxonomy JSONB DEFAULT '{}'::jsonb,
    distinctions_section JSONB DEFAULT '{}'::jsonb,
    opportunities_section JSONB DEFAULT '{}'::jsonb,
    footer_section JSONB DEFAULT '{}'::jsonb,
    about_section JSONB DEFAULT '{}'::jsonb,
    skills_page_settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
    email_delivery_status TEXT NOT NULL DEFAULT 'pending' CHECK (email_delivery_status IN ('pending', 'sent', 'failed', 'skipped')),
    email_message_id TEXT,
    turnstile_verified BOOLEAN NOT NULL DEFAULT false,
    ip_hash TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    read_at TIMESTAMPTZ,
    archived_at TIMESTAMPTZ
);

-- 18. Revisions (CMS audit trail)
CREATE TABLE IF NOT EXISTS public.revisions (
    id TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    content_id TEXT NOT NULL,
    action TEXT NOT NULL CHECK (action IN ('create', 'update', 'delete', 'publish', 'archive')),
    previous_state JSONB,
    new_state JSONB,
    actor TEXT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Activity Logs (Security & administrative telemetry)
CREATE TABLE IF NOT EXISTS public.activity_logs (
    id TEXT PRIMARY KEY,
    event TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('auth', 'content', 'media', 'security', 'system')),
    status TEXT NOT NULL CHECK (status IN ('success', 'failure', 'warning')),
    actor TEXT NOT NULL,
    ip_address_masked TEXT,
    user_agent TEXT,
    details JSONB DEFAULT '{}'::jsonb,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. Better Auth Relational PostgreSQL Tables
CREATE TABLE IF NOT EXISTS public."user" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "username" TEXT UNIQUE,
    "displayUsername" TEXT
);
ALTER TABLE public."user" ADD COLUMN IF NOT EXISTS "displayUsername" TEXT;

CREATE TABLE IF NOT EXISTS public."session" (
    "id" TEXT PRIMARY KEY,
    "expiresAt" TIMESTAMPTZ NOT NULL,
    "token" TEXT NOT NULL UNIQUE,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL REFERENCES public."user"("id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public."account" (
    "id" TEXT PRIMARY KEY,
    "issuer" TEXT,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL REFERENCES public."user"("id") ON DELETE CASCADE,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMPTZ,
    "refreshTokenExpiresAt" TIMESTAMPTZ,
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public."account" ADD COLUMN IF NOT EXISTS "issuer" TEXT;

CREATE TABLE IF NOT EXISTS public."verification" (
    "id" TEXT PRIMARY KEY,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMPTZ NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- HIGH-PERFORMANCE INDEXES (Partial & Composite B-Tree Indexes)
-- -----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_projects_slug_published ON public.projects (slug) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_projects_status_order ON public.projects (status, "order", display_order);
CREATE INDEX IF NOT EXISTS idx_projects_featured_published ON public.projects ("order") WHERE status = 'published' AND featured = true;

CREATE INDEX IF NOT EXISTS idx_skills_status_order ON public.skills (status, "order", category);
CREATE INDEX IF NOT EXISTS idx_skills_orbit_enabled ON public.skills (orbit_enabled, status, "order");
CREATE INDEX IF NOT EXISTS idx_skill_categories_enabled_order ON public.skill_categories (display_order) WHERE enabled = true;

CREATE INDEX IF NOT EXISTS idx_experiences_status_start ON public.experiences (status, start_date DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_achievements_status_order ON public.achievements (status, "order", display_order);
CREATE INDEX IF NOT EXISTS idx_certifications_published_latest ON public.certifications (status, issue_date DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_metrics_status_order ON public.metrics (status, "order", display_order);
CREATE INDEX IF NOT EXISTS idx_resumes_active ON public.resumes (active, archived, download_enabled) WHERE active = true AND archived = false;

CREATE INDEX IF NOT EXISTS idx_contact_messages_status_created ON public.contact_messages (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_revisions_content ON public.revisions (content_type, content_id);
CREATE INDEX IF NOT EXISTS idx_revisions_timestamp ON public.revisions (timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_timestamp ON public.activity_logs (timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_media_associated ON public.media (associated_content_type, associated_content_id);

CREATE INDEX IF NOT EXISTS idx_session_token ON public."session" ("token");
CREATE INDEX IF NOT EXISTS idx_session_userid ON public."session" ("userId");
CREATE INDEX IF NOT EXISTS idx_account_userid ON public."account" ("userId");
CREATE INDEX IF NOT EXISTS idx_user_email ON public."user" ("email");
CREATE INDEX IF NOT EXISTS idx_user_username ON public."user" ("username");
