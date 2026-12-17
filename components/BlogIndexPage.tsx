import Link from "next/link";
import type { BlogPost } from "@/lib/cms";
import type { PageData } from "@/data/site";
import { publishedBlogPosts } from "@/lib/content";
import { blogCategories, blogSummary } from "@/lib/blog-discovery";
import BlogDiscovery from "@/components/BlogDiscovery";
import { PageEntityGraph } from "@/components/seo/JsonLd";
import { ArrowUpRight } from "@/components/Icons";
import AttentionMinderLaunch from "@/components/AttentionMinderLaunch";

export default function BlogIndexPage({ page, posts }: { page: PageData; posts: BlogPost[] }) {
  const summaries = publishedBlogPosts({ posts }).map(blogSummary);
  return <main id="main-content" className="editorial-index">
    <PageEntityGraph slug={page.slug} title={page.title} description={page.description} eyebrow={page.navLabel} kind={page.kind} cards={page.cards} sections={page.sections} />
    <header className="editorial-index-hero">
      <div className="shell editorial-shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>{page.navLabel}</b></nav>
        <div className="editorial-hero-grid">
          <div><span className="eyebrow">Insights / Truefox AI</span><h1>{page.title}</h1><p>{page.intro}</p><a className="button button-primary" href="#article-library">Explore articles <ArrowUpRight /></a></div>
          <div className="editorial-library-stats"><span className="editorial-kicker">The engineering library</span><div><strong>{summaries.length}</strong><span>Published articles</span></div><div><strong>{blogCategories(summaries).length}</strong><span>Technical topics</span></div><p>From feasibility and architecture to production and operations.</p></div>
        </div>
      </div>
    </header>
    <div className="shell editorial-shell"><BlogDiscovery posts={summaries} /></div>
    <section className="shell editorial-shell editorial-project-cta" aria-labelledby="editorial-index-cta">
      <div><span className="eyebrow">From ideas to implementation</span><h2 id="editorial-index-cta">Have a technical challenge?</h2><p>Explore our engineering capabilities or discuss your project with the team.</p></div>
      <div className="editorial-cta-actions"><Link className="button button-primary" href="/request-quote">Discuss your project <ArrowUpRight /></Link><Link className="button button-ghost" href="/services">Explore services <ArrowUpRight /></Link></div>
    </section>
    <AttentionMinderLaunch />
  </main>;
}
