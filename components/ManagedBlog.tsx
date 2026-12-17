import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/cms";
import { publishedBlogPosts } from "@/lib/content";

export default function ManagedBlog({ posts }: { posts: BlogPost[] }) {
  const published = publishedBlogPosts({ posts });
  return <div className="managed-blog"><div className="managed-blog-heading"><span className="eyebrow">LATEST PERSPECTIVES</span><h2>PUBLISHED ARTICLES</h2></div>{published.length ? <div className="managed-blog-grid">{published.map((post) => <article id={post.slug} key={post.id}>{post.imageUrl ? <Link className="blog-card-image-link" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}><Image src={post.imageUrl} alt={post.imageAlt || post.title} width={post.imageWidth ?? 1200} height={post.imageHeight ?? 630} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={post.imageWidth && post.imageHeight ? "blog-card-cover blog-card-cover-full" : "blog-card-cover"} /></Link> : null}<span>{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div><small>{post.author} · {post.readTime}</small><time>{new Date(post.publishedAt).toLocaleDateString("en-CA", { dateStyle: "medium" })}</time></div><Link href={`/blog/${post.slug}`}>Read article</Link></article>)}</div> : <p className="managed-empty-copy">New articles are being prepared. Published posts will appear here.</p>}</div>;
}
