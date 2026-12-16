export type SeoEnvironment = Readonly<Record<string, string | undefined>>;

// Production remains indexable by default. Configure the same flag at build
// and start time on staging; preview hosts also require access control.
export function allowsIndexing(env: SeoEnvironment): boolean {
  return env.NODE_ENV === "production" && env.TRUEFOX_SEO_NOINDEX !== "1" &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === "production");
}

export function isCanonicalSlug(value: unknown): value is string {
  return typeof value === "string" && value.trim() === value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function canonicalUrl(origin: string, path: string): string {
  if (path !== "/" && (!path.startsWith("/") || !path.slice(1).split("/").every(isCanonicalSlug))) {
    throw new Error(`Invalid canonical content path: ${path}`);
  }
  return origin.replace(/\/$/, "") + (path === "/" ? "" : path);
}

export function validModifiedDate(updatedAt: string, publishedAt: string): string {
  const updated = Date.parse(updatedAt);
  const published = Date.parse(publishedAt);
  return Number.isFinite(updated) && updated >= published ? updatedAt : publishedAt;
}

export type SitemapEntry = {
  url: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  lastModified?: Date;
};

type PublishedPost = { slug: string; updatedAt: string; publishedAt: string };

// Callers provide the current registry and filtered published CMS records.
// Both sitemap formats consume the same output, without consulting draft plans.
export function buildSitemapEntries(origin: string, slugs: readonly string[], posts: readonly PublishedPost[]): SitemapEntry[] {
  const entries: SitemapEntry[] = [{ url: canonicalUrl(origin, "/"), changeFrequency: "weekly", priority: 1 }];
  for (const slug of new Set(slugs)) {
    if (!isCanonicalSlug(slug) || slug === "admin") throw new Error(`Invalid public registry slug: ${slug}`);
    entries.push({
      url: canonicalUrl(origin, `/${slug}`),
      changeFrequency: ["blog", "careers", "resources"].includes(slug) ? "weekly" : "monthly",
      priority: ["products", "services", "contact"].includes(slug) ? 0.9 : 0.7
    });
  }
  for (const post of posts) {
    if (!isCanonicalSlug(post.slug) || !Number.isFinite(Date.parse(post.publishedAt))) continue;
    entries.push({
      url: canonicalUrl(origin, `/blog/${post.slug}`),
      lastModified: new Date(validModifiedDate(post.updatedAt, post.publishedAt)),
      changeFrequency: "monthly",
      priority: 0.6
    });
  }
  return [...new Map(entries.map(entry => [entry.url, entry])).values()];
}
