import type { BlogPost } from "@/lib/cms";

export type BlogSummary = Pick<BlogPost, "id" | "slug" | "title" | "category" | "excerpt" | "author" | "publishedAt" | "readTime" | "imageUrl" | "imageAlt" | "imageWidth" | "imageHeight">;

export function blogSummary(post: BlogPost): BlogSummary {
  const { id, slug, title, category, excerpt, author, publishedAt, readTime, imageUrl, imageAlt, imageWidth, imageHeight } = post;
  return { id, slug, title, category: category?.trim() || "Other insights", excerpt, author, publishedAt, readTime, imageUrl, imageAlt, imageWidth, imageHeight };
}

export function blogCategories(posts: readonly BlogSummary[]): string[] {
  return [...new Set(posts.map(post => post.category))].sort((a, b) => a.localeCompare(b, "en"));
}

export function filterBlogSummaries(posts: readonly BlogSummary[], query: string, category: string): BlogSummary[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter(post => {
    const searchable = [post.title, post.excerpt, post.category, post.author].join(" ").toLowerCase();
    return (!category || post.category === category) && terms.every(term => searchable.includes(term));
  });
}

export function featuredBlog(posts: readonly BlogSummary[]): BlogSummary | undefined {
  return posts.find(post => post.slug === "how-to-deploy-ai-in-business") ?? posts[0];
}

export function blogHeadingId(index: number): string {
  return "article-section-" + (index + 1);
}

// Prefer explicitly linked published peers, then same-category articles.
// Do not recommend unrelated or unpublished content just to fill a grid.
export function relatedReading(post: BlogPost, published: readonly BlogPost[]): BlogPost[] {
  const eligible = new Map(published.filter(candidate => candidate.status === "published" && candidate.slug !== post.slug).map(candidate => [candidate.slug, candidate]));
  const selected = new Set<string>();
  for (const link of post.relatedLinks ?? []) {
    if (typeof link.href !== "string" || !link.href.startsWith("/blog/")) continue;
    const slug = link.href.slice(6);
    if (eligible.has(slug)) selected.add(slug);
  }
  for (const candidate of eligible.values()) {
    if (candidate.category === post.category) selected.add(candidate.slug);
  }
  return [...selected].slice(0, 3).map(slug => eligible.get(slug)!);
}
