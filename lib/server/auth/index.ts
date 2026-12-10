import "server-only";
import { betterAuth } from "better-auth";
import { username } from "better-auth/plugins";
import { getNeonPool } from "@/lib/neon/client";

/**
 * =============================================================================
 * Better Auth Server-Only Instance (Neon Serverless PostgreSQL Architecture)
 * =============================================================================
 * Better Auth connects natively to Neon PostgreSQL 'user', 'session',
 * 'account', and 'verification' tables via pg.Pool.
 * =============================================================================
 */

const authSecret = process.env.BETTER_AUTH_SECRET;
if (!authSecret || authSecret.length < 32) {
  throw new Error(
    "SECURITY CONFIGURATION ERROR: BETTER_AUTH_SECRET must be defined and at least 32 characters long."
  );
}

const authBaseUrl =
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

const neonPool = getNeonPool();

export const auth = betterAuth({
  database: neonPool ?? undefined,
  secret: authSecret,
  baseURL: authBaseUrl,
  trustedOrigins:
    process.env.NODE_ENV === "production"
      ? [
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
          process.env.BETTER_AUTH_URL || "http://localhost:3000",
        ].filter(Boolean)
      : [
          "http://localhost:*",
          "http://127.0.0.1:*",
          "http://localhost:3000",
          "http://127.0.0.1:3000",
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
          process.env.BETTER_AUTH_URL || "http://localhost:3000",
        ],
  user: {
    additionalFields: {
      username: {
        type: "string",
        required: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 4, // Permits bootstrap admin account; changed via password policy
  },
  plugins: [
    username(),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 24 hours rolling update
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes cache for fast lookups
    },
  },
  advanced: {
    cookiePrefix: "better-auth",
    useSecureCookies: process.env.NODE_ENV === "production",
  },
  rateLimit: {
    enabled: true,
    window: 60, // 60 seconds
    max: 10, // 10 attempts per window for brute-force defense
    storage: "memory", // Keep rate limiting in-memory to avoid requiring a separate rateLimit SQL table
  },
});

export type Auth = typeof auth;
export type Session = typeof auth.$Infer.Session.session;
export type User = typeof auth.$Infer.Session.user;
