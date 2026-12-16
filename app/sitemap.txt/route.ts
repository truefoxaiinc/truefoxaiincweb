import { getPublicSitemap } from "@/lib/seo-sitemap";

export const revalidate = 60;

export async function GET() {
  const entries = await getPublicSitemap();
  return new Response(entries.length ? entries.map(entry => entry.url).join("\n") + "\n" : "", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=60" }
  });
}
