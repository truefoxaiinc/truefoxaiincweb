import type { BlogPost } from "@/lib/cms";

// A checked-in editorial revision applies only to the same published record
// when it is newer than the remote version. A newer CMS edit stays authoritative.
export function applyBlogEditorialRevision(post: BlogPost, local?: BlogPost): BlogPost {
  if (!local || local.id !== post.id || local.slug !== post.slug ||
      local.status !== "published" || post.status !== "published" ||
      !local.seoTitle || !local.references?.length) return post;
  const localDate = Date.parse(local.updatedAt);
  const remoteDate = Date.parse(post.updatedAt);
  if (!Number.isFinite(localDate) || !Number.isFinite(remoteDate) || localDate <= remoteDate ||
      localDate < Date.parse(post.publishedAt)) return post;
  return {
    ...post,
    seoTitle: local.seoTitle,
    excerpt: local.excerpt,
    content: local.content,
    relatedLinks: local.relatedLinks,
    references: local.references,
    updatedAt: local.updatedAt,
    readTime: local.readTime
  };
}

export function blogSeoTitle(post: BlogPost, fallback: string): string {
  return typeof post.seoTitle === "string" && post.seoTitle.trim() ? post.seoTitle.trim() : fallback;
}

export function blogReadingTime(content: string): string {
  const words = content.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{2,3}\s+/gm, "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200)) + " min read";
}

export function blogContentBlocks(content: string): { kind: "h2" | "h3" | "p"; text: string }[] {
  return content.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
    if (line.startsWith("### ")) return { kind: "h3", text: line.slice(4) };
    if (line.startsWith("## ")) return { kind: "h2", text: line.slice(3) };
    return { kind: "p", text: line };
  });
}

export function blogReferences(value: unknown): { label: string; href: string }[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: { label: string; href: string }[] = [];
  for (const item of value) {
    if (!item || typeof item.label !== "string" || !item.label.trim() || typeof item.href !== "string") continue;
    try {
      const url = new URL(item.href);
      if (url.protocol !== "https:" || url.username || url.password || seen.has(url.href)) continue;
      seen.add(url.href);
      result.push({ label: item.label.trim(), href: url.href });
      if (result.length === 12) break;
    } catch { /* Ignore malformed CMS references. */ }
  }
  return result;
}
