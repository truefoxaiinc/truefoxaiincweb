"use client";

import { useRef, useState } from "react";
import EditorialBlogCard from "@/components/EditorialBlogCard";
import { blogCategories, featuredBlog, filterBlogSummaries, type BlogSummary } from "@/lib/blog-discovery";

export default function BlogDiscovery({ posts }: { posts: BlogSummary[] }) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = blogCategories(posts);
  const filtering = Boolean(query.trim() || category);
  const matches = filterBlogSummaries(posts, query, category);
  const featured = filtering ? undefined : featuredBlog(matches);
  const remaining = featured ? matches.filter(post => post.slug !== featured.slug) : matches;
  const clear = () => { setQuery(""); setCategory(""); search.current?.focus(); };

  return <section id="article-library" className="editorial-library" aria-labelledby="editorial-library-title">
    <div className="editorial-library-top">
      <div><span className="eyebrow">Engineering library</span><h2 id="editorial-library-title">Explore our insights.</h2></div>
      <p>Find practical guidance for your next AI or software engineering project.</p>
    </div>
    <div className="editorial-filters" role="search" aria-label="Search articles">
      <div className="editorial-search-field"><label htmlFor="article-search">Search articles</label>
        <input ref={search} type="search" id="article-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search AI, deployment, computer vision…" aria-controls="article-results" />
      </div>
      <div className="editorial-topic-field"><label htmlFor="article-topic">Topic</label>
        <select id="article-topic" value={category} onChange={event => setCategory(event.target.value)} aria-controls="article-results">
          <option value="">All topics</option>{categories.map(topic => <option key={topic} value={topic}>{topic}</option>)}
        </select>
      </div>
      {filtering && <button className="button button-ghost button-small" type="button" onClick={clear}>Clear filters</button>}
    </div>
    <div className="editorial-results-header"><p role="status" aria-live="polite">{matches.length} {matches.length === 1 ? "article" : "articles"}{filtering ? " found" : " in the library"}</p><span>{filtering ? "Search results" : "Featured + recent articles"}</span></div>
    <div id="article-results">
      {featured && <EditorialBlogCard post={featured} featured />}
      {remaining.length > 0 && <div className="editorial-card-grid">{remaining.map(post => <EditorialBlogCard key={post.id} post={post} />)}</div>}
      {!matches.length && <div className="editorial-empty"><h3>{posts.length ? "No matching articles" : "New articles are being prepared"}</h3><p>{posts.length ? "Try another keyword or choose all topics." : "Check back for more engineering perspectives."}</p>{filtering && <button className="button button-primary" type="button" onClick={clear}>Show all articles</button>}</div>}
    </div>
  </section>;
}
