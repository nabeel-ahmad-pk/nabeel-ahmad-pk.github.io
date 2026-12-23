// Public site URL. Override with NEXT_PUBLIC_SITE_URL for a custom domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nahmad-cc.github.io/portfolio";

// Sub-path for GitHub Pages project sites, e.g. "/portfolio". Empty for a
// custom domain at the root.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset or hash link with the base path. */
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}
