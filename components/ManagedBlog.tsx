import type { BlogPost } from "@/lib/cms";
import { publishedBlogPosts } from "@/lib/content";
import BlogArticleCard from "@/components/BlogArticleCard";

export default function ManagedBlog({ posts }: { posts: BlogPost[] }) {
  const published = publishedBlogPosts({ posts });
  return <div className="managed-blog"><div className="managed-blog-heading"><span className="eyebrow">LATEST PERSPECTIVES</span><h2>PUBLISHED ARTICLES</h2></div>{published.length ? <div className="managed-blog-grid">{published.map(post => <BlogArticleCard post={post} key={post.id} />)}</div> : <p className="managed-empty-copy">New articles are being prepared. Published posts will appear here.</p>}</div>;
}
