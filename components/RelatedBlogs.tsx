import Link from "next/link";
import type { BlogPost } from "@/lib/cms";
import BlogArticleCard from "@/components/BlogArticleCard";
import { ArrowUpRight } from "@/components/Icons";
import { hasRelatedBlogs, relatedBlogIntros } from "@/lib/related-blogs";

export default function RelatedBlogs({ pageSlug, posts }: { pageSlug: string; posts: BlogPost[] }) {
  if (!hasRelatedBlogs(pageSlug) || !posts.length) return null;
  const sizes = posts.length === 1 ? "(max-width: 760px) 100vw, 560px" :
    posts.length === 2 ? "(max-width: 760px) 100vw, 50vw" :
    "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw";

  return (
    <section className="section related-blogs" id="related-blogs" aria-labelledby="related-blogs-title">
      <div className="shell">
        <div className="managed-blog-heading">
          <span className="eyebrow">ENGINEERING INSIGHTS</span>
          <h2 id="related-blogs-title">Related articles</h2>
          <p>{relatedBlogIntros[pageSlug]}</p>
        </div>
        <div className={"managed-blog-grid related-blog-grid related-blog-grid-" + posts.length}>
          {posts.map(post => <BlogArticleCard post={post} key={post.id} sizes={sizes} />)}
        </div>
        <div className="related-blog-actions">
          <Link className="button button-ghost" href="/blog">Explore all articles<ArrowUpRight /></Link>
        </div>
      </div>
    </section>
  );
}
