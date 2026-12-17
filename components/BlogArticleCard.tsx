import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/cms";

export default function BlogArticleCard({ post, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" }: { post: BlogPost; sizes?: string }) {
  const href = "/blog/" + post.slug;
  return (
    <article id={post.slug}>
      {post.imageUrl ? (
        <Link className="blog-card-image-link" href={href} aria-label={"Read " + post.title}>
          <Image src={post.imageUrl} alt={post.imageAlt || post.title} width={post.imageWidth ?? 1200} height={post.imageHeight ?? 630} sizes={sizes} className={post.imageWidth && post.imageHeight ? "blog-card-cover blog-card-cover-full" : "blog-card-cover"} />
        </Link>
      ) : null}
      <span>{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <div><small>{post.author} · {post.readTime}</small><time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-CA", { dateStyle: "medium" })}</time></div>
      <Link href={href} aria-label={"Read article: " + post.title}>Read article</Link>
    </article>
  );
}
