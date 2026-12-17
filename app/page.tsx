import HomePage from "@/components/HomePage";
import { HomeEntityGraph } from "@/components/seo/JsonLd";
import { createPageMetadata, homeTitle, homeDescription } from "@/lib/seo";
import { getCmsData, publishedBlogPosts } from "@/lib/content";

export const metadata = createPageMetadata({
  path: "/", title: homeTitle, description: homeDescription, imageAlt: "Truefox AI — applied AI engineering"
});

// Share the public CMS publication and editorial precedence used by the blog.
export default async function Page() {
  const published = publishedBlogPosts(await getCmsData());
  const featuredSlugs = ["how-to-deploy-ai-in-business", "private-ai", "industrial-iot-edge-monitoring"];
  const insights = featuredSlugs.flatMap(slug => published.filter(post => post.slug === slug));
  return <><HomeEntityGraph /><HomePage insights={insights} /></>;
}
