export const SITE_NAME = "Rumah Keyboard";
export const SITE_URL = "https://rumahkeyboard.com";
export const DEFAULT_TITLE =
  "Rumah Keyboard — Mechanical Keyboard, Custom Switch & Keycaps";
export const DEFAULT_DESCRIPTION =
  "Destinasi utama mechanical keyboard, custom switch, PBT keycaps, dan perlengkapan modding antusias di Indonesia. 100% produk resmi dan original.";

/**
 * Resolve the canonical origin for the current runtime, falling back to SITE_URL.
 */
export function getSiteOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return SITE_URL;
}

/**
 * Truncate text cleanly at word boundaries for meta descriptions (~155 chars).
 */
export function truncateDescription(text, maxLength = 155) {
  if (!text || typeof text !== "string") return DEFAULT_DESCRIPTION;
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return DEFAULT_DESCRIPTION;
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}
