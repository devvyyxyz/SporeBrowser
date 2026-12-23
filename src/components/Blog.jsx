import { useMemo, useState } from "react";
import Panel from "./Panel.jsx";

const CATEGORIES = ["All", "News", "Stories", "Guides"];
const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "title", label: "Title A–Z" },
];
const POSTS = [];

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function Skeleton({ className }) {
  return <span className={`blog-skeleton-line ${className}`} />;
}

function FeaturedSkeleton() {
  return (
    <div className="blog-featured blog-featured-skeleton" aria-hidden="true">
      <Skeleton className="blog-skeleton-tag" />
      <Skeleton className="blog-skeleton-title blog-skeleton-title-lg" />
      <Skeleton className="blog-skeleton-text" />
      <Skeleton className="blog-skeleton-text short" />
      <div className="blog-skeleton-meta">
        <Skeleton className="blog-skeleton-pill" />
        <Skeleton className="blog-skeleton-pill short" />
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="blog-skeleton-card" aria-hidden="true">
      <Skeleton className="blog-skeleton-tag" />
      <Skeleton className="blog-skeleton-title" />
      <Skeleton className="blog-skeleton-text" />
      <Skeleton className="blog-skeleton-text short" />
      <div className="blog-skeleton-meta">
        <Skeleton className="blog-skeleton-pill" />
        <Skeleton className="blog-skeleton-pill short" />
      </div>
    </div>
  );
}

function PostMeta({ post }) {
  return (
    <div className="blog-meta">
      <span>By {post.author}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </div>
  );
}

function PostCard({ post }) {
  return (
    <article className="blog-card">
      <span className="blog-tag">{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <PostMeta post={post} />
    </article>
  );
}

function FeaturedPost({ post }) {
  return (
    <article className="blog-featured">
      <span className="blog-tag">{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <PostMeta post={post} />
    </article>
  );
}

export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const visible = useMemo(() => {
    const items = POSTS.filter((post) => {
      const haystack = `${post.title} ${post.excerpt} ${post.author} ${post.category}`.toLowerCase();
      const matchesCategory = category === "All" || post.category === category;
      return matchesCategory && haystack.includes(query.trim().toLowerCase());
    });

    items.sort((a, b) => {
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "title") return a.title.localeCompare(b.title);
      return new Date(b.date) - new Date(a.date);
    });

    return items;
  }, [query, category, sort]);

  const hasFilters = Boolean(query.trim() || category !== "All");

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  const results = POSTS.length === 0 && !hasFilters ? (
    <>
      <FeaturedSkeleton />
      <div className="blog-grid">
        {Array.from({ length: 6 }, (_, index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
      <p className="blog-note" role="status">
        No posts yet. These placeholder cards will be replaced when the first stories are published.
      </p>
    </>
  ) : visible.length === 0 ? (
    <p className="empty">
      No posts match your filters.
      <button type="button" className="btn sm" onClick={clearFilters}>Clear filters</button>
    </p>
  ) : (
    <>
      <FeaturedPost post={visible[0]} />
      <div className="blog-grid">
        {visible.slice(1).map((post) => (
          <PostCard key={post.title} post={post} />
        ))}
      </div>
    </>
  );

  return (
    <Panel title="The Blog">
      <div className="blog-layout">
        <aside className="blog-sidebar">
          <div className="blog-sidebar-head">Search &amp; sort</div>
          <div className="blog-search">
            <label htmlFor="blog-search" className="visually-hidden">Search posts</label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search posts"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <h3>Categories</h3>
          {CATEGORIES.map((entry) => (
            <button
              key={entry}
              type="button"
              className={`blog-cat${category === entry ? " on" : ""}`}
              aria-pressed={category === entry}
              onClick={() => setCategory(entry)}
            >
              {entry}
            </button>
          ))}

          <h3>Sort by</h3>
          <div className="blog-sort-row">
            <label htmlFor="blog-sort">Sort</label>
            <select id="blog-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {SORTS.map((entry) => (
                <option key={entry.value} value={entry.value}>{entry.label}</option>
              ))}
            </select>
          </div>

          <button type="button" className="blog-clear" onClick={clearFilters} disabled={!hasFilters}>
            Clear filters
          </button>
        </aside>

        <div className="blog-content">
          <div className="blog-tool">
            <h2>Latest posts</h2>
            <span>
              {POSTS.length === 0 ? "0 posts" : `${visible.length} ${visible.length === 1 ? "post" : "posts"}`}
            </span>
          </div>
          {results}
        </div>
      </div>
    </Panel>
  );
}