import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import BlogIndexPage from "@/components/BlogIndexPage";
import AboutPage from "@/components/AboutPage";
import { pageSlugs, pages } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { getCmsData, publishedBlogPosts } from "@/lib/content";
import { hasRelatedBlogs, selectRelatedBlogs } from "@/lib/related-blogs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return pageSlugs.map(slug => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return createPageMetadata({
    path: `/${slug}`, title: page.seoTitle || page.navLabel, description: page.description,
    imageAlt: `${page.navLabel} — Truefox AI`
  });
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  if (slug === "about") return <AboutPage page={page} />;
  let managed;
  if (slug === "careers" || slug === "blog" || hasRelatedBlogs(slug)) {
    managed = await getCmsData();
  }
  if (slug === "blog") return <BlogIndexPage page={page} posts={managed?.posts ?? []} />;
  const relatedPosts = hasRelatedBlogs(slug) ? selectRelatedBlogs(slug, publishedBlogPosts(managed)) : [];
  return <PageRenderer page={page} managed={managed ? { jobs: managed.jobs, posts: managed.posts } : undefined} relatedPosts={relatedPosts} />;
}
