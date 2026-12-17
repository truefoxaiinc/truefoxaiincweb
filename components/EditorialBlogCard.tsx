import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/Icons";
import type { BlogSummary } from "@/lib/blog-discovery";

export default function EditorialBlogCard({ post, featured = false }: { post: BlogSummary; featured?: boolean }) {
  const href = "/blog/" + post.slug;
  return (
    <article className={"editorial-card" + (featured ? " editorial-card-featured" : "")} data-blog-slug={post.slug}>
      {post.imageUrl ? <Link className="editorial-card-media" href={href} aria-label={"Read " + post.title}>
        <Image src={post.imageUrl} alt={post.imageAlt || post.title} width={post.imageWidth ?? 1200} height={post.imageHeight ?? 630}
          sizes={featured ? "(max-width: 800px) 100vw, 58vw" : "(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 33vw"} />
      </Link> : null}
      <div className="editorial-card-copy">
        {featured && <span className="editorial-kicker">Featured guide</span>}
        <div className="editorial-card-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
        <h3><Link href={href}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="editorial-card-footer"><span>{post.author}<br /><time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-CA", { dateStyle: "medium", timeZone: "UTC" })}</time></span>
          <Link className="editorial-read-link" href={href} aria-label={"Read article: " + post.title}>Read article <ArrowUpRight /></Link>
        </div>
      </div>
    </article>
  );
}
