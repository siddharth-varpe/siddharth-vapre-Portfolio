import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { Pool } from "pg";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";

/**
 * =============================================================================
 * Neon Serverless PostgreSQL Client & High-Speed Query Layer
 * =============================================================================
 * - Uses @neondatabase/serverless HTTP SQL transport for zero-cold-start,
 *   single-roundtrip queries in Server Components, API routes, and serverless.
 * - Uses a pooled pg.Pool singleton for Better Auth compatibility.
 * - Provides parameterized query/mutation helpers that safely serialize JSONB
 *   objects & arrays without double-encoding or array-literal syntax issues.
 * - Wraps public read paths in Next.js Data Cache (`unstable_cache`) with
 *   explicit tag invalidation (`invalidatePortfolioCache`) on admin writes.
 * =============================================================================
 */

export const PORTFOLIO_CACHE_TAG = "portfolio-content";
export const CACHE_REVALIDATE_SECONDS = 300;

declare global {
  var _neonSqlClient: NeonQueryFunction<false, false> | undefined;
  var _neonSqlConnString: string | undefined;
  var _neonPgPool: Pool | undefined;
  var _neonPgPoolConnString: string | undefined;
}

/**
 * Resolves the authoritative Neon PostgreSQL connection string from env.
 */
export function getNeonConnectionString(): string | null {
  const url =
    process.env.DATABASE_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL ||
    "";
  return url.trim() || null;
}

export function isNeonConfigured(): boolean {
  return Boolean(getNeonConnectionString());
}

/**
 * Returns a cached HTTP SQL client from `@neondatabase/serverless`, or null when
 * no database URL is configured (e.g., offline Vitest unit test runs).
 */
export function getNeonSql(): NeonQueryFunction<false, false> | null {
  const connString = getNeonConnectionString();
  if (!connString) return null;

  if (!globalThis._neonSqlClient || globalThis._neonSqlConnString !== connString) {
    globalThis._neonSqlClient = neon(connString);
    globalThis._neonSqlConnString = connString;
  }
  return globalThis._neonSqlClient;
}

/**
 * Returns a cached node-postgres Pool targeting Neon PostgreSQL (for Better Auth).
 */
export function getNeonPool(): Pool | null {
  const connString = getNeonConnectionString();
  if (!connString) return null;

  if (!globalThis._neonPgPool || globalThis._neonPgPoolConnString !== connString) {
    globalThis._neonPgPool = new Pool({
      connectionString: connString,
      max: 10,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
    });
    globalThis._neonPgPoolConnString = connString;
  }
  return globalThis._neonPgPool;
}

function serializeDbValue(value: unknown): unknown {
  if (value === undefined) return null;
  if (value === null) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") return JSON.stringify(value);
  return value;
}

function sanitizeIdentifier(name: string): string {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) {
    throw new Error(`Invalid SQL identifier: ${name}`);
  }
  return `"${name}"`;
}

/**
 * Execute a parameterized SELECT query against Neon over HTTP.
 */
export async function neonQuery<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const sql = getNeonSql();
  if (!sql) return [];
  const rows = await sql.query(text, params);
  return rows as T[];
}

/**
 * Execute a parameterized SELECT query and return the first row or null.
 */
export async function neonQueryOne<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T | null> {
  const rows = await neonQuery<T>(text, params);
  return rows[0] ?? null;
}

/**
 * Insert a record into a Neon table, safely serializing JSONB objects/arrays.
 */
export async function neonInsert<T = Record<string, unknown>>(
  table: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  const sql = getNeonSql();
  if (!sql) return null;

  const entries = Object.entries(payload).filter(([, v]) => v !== undefined);
  if (entries.length === 0) return null;

  const cols = entries.map(([k]) => sanitizeIdentifier(k)).join(", ");
  const placeholders = entries.map((_, i) => `$${i + 1}`).join(", ");
  const values = entries.map(([, v]) => serializeDbValue(v));

  const query = `INSERT INTO public.${sanitizeIdentifier(table)} (${cols}) VALUES (${placeholders}) RETURNING *`;
  const rows = await sql.query(query, values);
  return (rows as T[])[0] ?? null;
}

/**
 * Upsert a record into a Neon table on conflict (defaults to `id`).
 */
export async function neonUpsert<T = Record<string, unknown>>(
  table: string,
  payload: Record<string, unknown>,
  conflictColumn = "id"
): Promise<T | null> {
  const sql = getNeonSql();
  if (!sql) return null;

  const entries = Object.entries(payload).filter(([, v]) => v !== undefined);
  if (entries.length === 0) return null;

  const cols = entries.map(([k]) => sanitizeIdentifier(k)).join(", ");
  const placeholders = entries.map((_, i) => `$${i + 1}`).join(", ");
  const values = entries.map(([, v]) => serializeDbValue(v));

  const updateSet = entries
    .filter(([k]) => k !== conflictColumn)
    .map(([k]) => `${sanitizeIdentifier(k)} = EXCLUDED.${sanitizeIdentifier(k)}`)
    .join(", ");

  const conflictSql = updateSet
    ? `ON CONFLICT (${sanitizeIdentifier(conflictColumn)}) DO UPDATE SET ${updateSet}`
    : `ON CONFLICT (${sanitizeIdentifier(conflictColumn)}) DO NOTHING`;

  const query = `INSERT INTO public.${sanitizeIdentifier(table)} (${cols}) VALUES (${placeholders}) ${conflictSql} RETURNING *`;
  const rows = await sql.query(query, values);
  return (rows as T[])[0] ?? null;
}

/**
 * Update records matching a single column condition.
 */
export async function neonUpdateBy<T = Record<string, unknown>>(
  table: string,
  matchColumn: string,
  matchValue: unknown,
  payload: Record<string, unknown>
): Promise<T[]> {
  const sql = getNeonSql();
  if (!sql) return [];

  const entries = Object.entries(payload).filter(([, v]) => v !== undefined);
  if (entries.length === 0) return [];

  const setClauses = entries
    .map(([k], i) => `${sanitizeIdentifier(k)} = $${i + 1}`)
    .join(", ");
  const values = [...entries.map(([, v]) => serializeDbValue(v)), serializeDbValue(matchValue)];

  const query = `UPDATE public.${sanitizeIdentifier(table)} SET ${setClauses} WHERE ${sanitizeIdentifier(matchColumn)} = $${entries.length + 1} RETURNING *`;
  const rows = await sql.query(query, values);
  return rows as T[];
}

/**
 * Delete records matching a single column condition.
 */
export async function neonDeleteBy(
  table: string,
  matchColumn: string,
  matchValue: unknown
): Promise<number> {
  const sql = getNeonSql();
  if (!sql) return 0;

  const query = `DELETE FROM public.${sanitizeIdentifier(table)} WHERE ${sanitizeIdentifier(matchColumn)} = $1 RETURNING id`;
  const rows = await sql.query(query, [serializeDbValue(matchValue)]);
  return rows.length;
}

/**
 * Wraps read queries in Next.js Data Cache (`unstable_cache`) for sub-millisecond
 * cross-request retrieval while gracefully running directly in non-Next contexts (Vitest / scripts).
 */
export async function cachedPortfolioQuery<T>(
  keyParts: string[],
  tags: string[],
  fetcher: () => Promise<T>,
  revalidateSeconds = CACHE_REVALIDATE_SECONDS
): Promise<T> {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return fetcher();
  }

  try {
    const cachedFn = unstable_cache(fetcher, keyParts, {
      tags: Array.from(new Set([PORTFOLIO_CACHE_TAG, ...tags])),
      revalidate: revalidateSeconds,
    });
    return await cachedFn();
  } catch {
    return fetcher();
  }
}

/**
 * Immediately purges Next.js Data Cache entries after any admin CMS mutation.
 */
export function invalidatePortfolioCache(...tags: string[]): void {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return;
  }

  try {
    for (const tag of new Set([PORTFOLIO_CACHE_TAG, ...tags])) {
      revalidateTag(tag);
    }
    revalidatePath("/", "layout");
  } catch {
    // Safe no-op outside Next.js request lifecycle (CLI scripts / unit tests)
  }
}
