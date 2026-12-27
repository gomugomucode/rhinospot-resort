/** Canonical production domain, verified on 2026-12-27. */
export const PRODUCTION_URL = "https://rhinospot-resort.vercel.app";

type Environment = Readonly<Record<string, string | undefined>>;

/** One policy for metadata, HTTP headers, robots and sitemap. Never index previews. */
export function getIndexingConfig(env: Environment) {
  let origin = PRODUCTION_URL;
  let valid = true;
  if (env.SITE_URL) {
    try {
      const url = new URL(env.SITE_URL);
      if (url.protocol !== "https:" || url.username || url.password ||
          url.pathname !== "/" || url.search || url.hash) throw new Error("Invalid canonical URL");
      origin = url.origin;
    } catch {
      valid = false;
    }
  }
  const production = env.VERCEL_ENV === "production";
  const explicitNonVercelProduction = !env.VERCEL_ENV && env.SITE_INDEXABLE === "1";
  const indexable = valid && env.SITE_INDEXABLE !== "0" &&
    (production || explicitNonVercelProduction);
  return { origin, indexable };
}

export const indexingConfig = getIndexingConfig(process.env);
