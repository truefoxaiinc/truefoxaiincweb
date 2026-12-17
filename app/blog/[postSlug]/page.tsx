import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/Icons";
import { BlogPostingEntityGraph } from "@/components/seo/JsonLd";
import EditorialBlogCard from "@/components/EditorialBlogCard";
import { blogHeadingId, blogSummary, relatedReading } from "@/lib/blog-discovery";

function renderInternalLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[a-z0-9-/?=&]+\))/i).map((part, index) => {
    const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/i.exec(part);
    return match ? <Link href={match[2]} key={`${match[2]}-${index}`}>{match[1]}</Link> : part;
  });
}
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { validModifiedDate } from "@/lib/seo-policy";
import { blogContentBlocks, blogReferences, blogSeoTitle } from "@/lib/blog-editorial";
import { getCmsData, getPublishedBlogPost, publishedBlogPosts } from "@/lib/content";

type Props = { params: Promise<{ postSlug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  return publishedBlogPosts(await getCmsData()).map((post) => ({ postSlug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedBlogPost((await params).postSlug);
  if (!post) notFound();
  return createPageMetadata({
    path: `/blog/${post.slug}`, title: blogSeoTitle(post, `${post.title} | ${site.name}`), description: post.excerpt,
    image: post.imageUrl, imageAlt: post.imageAlt || post.title, imageWidth: post.imageWidth, imageHeight: post.imageHeight,
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt }
  });
}

export default async function BlogPostPage({ params }: Props) {
  const slug = (await params).postSlug;
  const posts = publishedBlogPosts(await getCmsData());
  const post = posts.find(candidate => candidate.slug === slug);
  if (!post) notFound();
  const references = blogReferences(post.references);
  const modified = validModifiedDate(post.updatedAt, post.publishedAt);
  const blocks = blogContentBlocks(post.content);
  const headings = blocks.flatMap((block, index) => block.kind === "h2" ? [{ id: blogHeadingId(index), title: block.text }] : []);
  const recommendations = relatedReading(post, posts);
  const hasContents = headings.length > 0 || references.length > 0;

  return <main id="main-content" className="blog-post-page editorial-post">
    <BlogPostingEntityGraph post={post} />
    <article className="shell blog-post-article editorial-shell">
      <header className="editorial-article-header">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><b aria-current="page">{post.title}</b></nav>
        <Link className="editorial-back-link" href="/blog">← All articles</Link>
        <span className="eyebrow">{post.category}</span>
        <h1>{post.title}</h1>
        <p className="blog-post-dek">{post.excerpt}</p>
        <div className="blog-post-meta"><span>{post.author}</span><span>Published <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "UTC" })}</time></span><span>{post.readTime}</span>{Date.parse(modified) > Date.parse(post.publishedAt) && <span>Updated <time dateTime={modified}>{new Date(modified).toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "UTC" })}</time></span>}</div>
      </header>
      {post.imageUrl ? <figure className="blog-post-figure"><Image src={post.imageUrl} alt={post.imageAlt || post.title} width={post.imageWidth ?? 1200} height={post.imageHeight ?? 630} sizes="(max-width: 768px) 100vw, (max-width: 1260px) 95vw, 1200px" priority className="blog-post-cover" /><figcaption>Truefox AI conceptual illustration; not actual product performance or client results.</figcaption></figure> : null}
      <div className={"editorial-article-layout" + (hasContents ? "" : " editorial-article-layout-single")}>
        {hasContents && <aside className="editorial-article-sidebar">
          <nav className="editorial-toc" aria-label="On this page">
            <span className="editorial-kicker">On this page</span>
            <ol>{headings.map(heading => <li key={heading.id}><a href={"#" + heading.id}>{heading.title}</a></li>)}{references.length > 0 && <li><a href="#blog-references-title">Technical references</a></li>}</ol>
          </nav>
          <Link className="editorial-sidebar-link" href="/services">Explore engineering services <ArrowUpRight /></Link>
        </aside>}
        <div className="editorial-reading-column">
          <div className="blog-post-copy" id="article-content">
            {blocks.map((block, index) => block.kind === "h2" ? <h2 id={blogHeadingId(index)} key={index}>{block.text}</h2> : block.kind === "h3" ? <h3 id={blogHeadingId(index)} key={index}>{block.text}</h3> : <p key={index}>{renderInternalLinks(block.text)}</p>)}
            {references.length > 0 && <section className="editorial-references" aria-labelledby="blog-references-title"><h2 id="blog-references-title">Further reading and technical references</h2><ul>{references.map(reference => <li key={reference.href}><a href={reference.href} rel="noopener noreferrer">{reference.label}</a></li>)}</ul></section>}
          </div>
          {post.relatedLinks?.length ? <nav className="blog-post-related editorial-article-links" aria-label="Related articles and services"><span className="editorial-kicker">Explore the engineering context</span><div>{post.relatedLinks.map(link => <Link className="button button-ghost" href={link.href} key={link.href}>{link.label}<ArrowUpRight /></Link>)}</div></nav> : null}
          <Link className="editorial-back-link" href="/blog">← More perspectives</Link>
        </div>
      </div>
    </article>
    {recommendations.length > 0 && <section className="shell editorial-shell editorial-related-reading" aria-labelledby="editorial-related-title">
      <div className="editorial-library-top"><div><span className="eyebrow">Continue exploring</span><h2 id="editorial-related-title">Related reading</h2></div><Link className="button button-ghost" href="/blog">All articles <ArrowUpRight /></Link></div>
      <div className="editorial-card-grid">{recommendations.map(candidate => <EditorialBlogCard key={candidate.id} post={blogSummary(candidate)} />)}</div>
    </section>}
    <section className="shell editorial-shell editorial-project-cta" aria-labelledby="editorial-post-cta">
      <div><span className="eyebrow">Put the ideas to work</span><h2 id="editorial-post-cta">Planning an AI project?</h2><p>Discuss your workflow, technical constraints and intended outcome with our engineering team.</p></div>
      <div className="editorial-cta-actions"><Link className="button button-primary" href="/request-quote">Request project assessment <ArrowUpRight /></Link><Link className="button button-ghost" href="/services">Explore services <ArrowUpRight /></Link></div>
    </section>
  </main>;
}
