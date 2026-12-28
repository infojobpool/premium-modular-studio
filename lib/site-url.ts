/**
 * Canonical site origin for Open Graph, JSON-LD, and absolute URLs.
 *
 * **Link previews:** `og:image` uses this origin. If it does not match the URL you share
 * (e.g. you share `*.vercel.app` but this defaults to another domain), thumbnails will break.
 *
 * Production always uses the canonical domain. Other environments can override it.
 * Priority outside production:
 * 1. `NEXT_PUBLIC_SITE_URL` — set in Vercel to your public site (e.g. `https://www.vividin2erio.com`).
 * 2. `VERCEL_URL` — set automatically on Vercel (`https://<deployment>.vercel.app`).
 * 3. Fallback marketing domain.
 */
export const SITE_DOMAIN = "vividin2erio.com" as const;
export const PRODUCTION_SITE_URL = `https://www.${SITE_DOMAIN}`;

export function getSiteUrl(): string {
  // Production must never infer a canonical from a preview host or stale environment value.
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_SITE_URL;
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && /^https?:\/\//i.test(explicit)) {
    return explicit.replace(/\/$/, "");
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.replace(/^https?:\/\//i, "").replace(/\/$/, "");
    return `https://${host}`;
  }
  return PRODUCTION_SITE_URL;
}
