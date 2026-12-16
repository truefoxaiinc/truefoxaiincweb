import { pageSlugs, site } from "@/data/site";
import { getCmsData, publishedBlogPosts } from "@/lib/content";
import { allowsIndexing, buildSitemapEntries } from "@/lib/seo-policy";

export async function getPublicSitemap() {
  if (!allowsIndexing(process.env)) return [];
  return buildSitemapEntries(site.url, pageSlugs, publishedBlogPosts(await getCmsData()));
}
