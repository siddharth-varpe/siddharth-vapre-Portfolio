import "server-only";
import { isNeonConfigured, neonQueryOne } from "@/lib/neon/client";

/**
 * =============================================================================
 * DATABASE LAYER — NEON SERVERLESS POSTGRESQL INTEGRATION
 * =============================================================================
 * Active Database: Neon Serverless PostgreSQL
 * Transport:
 * - Repositories: `@neondatabase/serverless` HTTP SQL (`neon()`) + Next.js Data Cache
 * - Authentication: Better Auth via pooled `pg.Pool` (`DATABASE_URL`)
 * =============================================================================
 */

/**
 * Safe connectivity check against Neon PostgreSQL.
 * Returns health status and roundtrip latency without exposing credentials.
 */
export async function pingDatabase(): Promise<{ success: boolean; latencyMs: number }> {
  const start = Date.now();
  try {
    if (isNeonConfigured()) {
      const row = await neonQueryOne<{ ok: number }>("SELECT 1 AS ok");
      if (row?.ok === 1) {
        return { success: true, latencyMs: Date.now() - start };
      }
    }
  } catch {
    // Handled gracefully without exposing host details
  }
  return {
    success: !isNeonConfigured(),
    latencyMs: Date.now() - start,
  };
}

// Re-export modular database utilities, errors, repositories, and mappers
export * from "./db/errors";
export * from "./db/repositories/content";
export * from "./db/repositories/admin";
export * from "./db/store";
export * from "./db/mappers";
