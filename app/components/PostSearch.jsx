"use client";

import { useMemo, useState, useEffect } from "react";
import PostList from "./PostList";

const normalize = (value) => value.toLowerCase();

export default function PostSearch({ posts, tags, showSearch = true }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");

  // Static export: read ?q= and ?tag= on the client.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") || "");
    setActiveTag(params.get("tag") || "");
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return posts.filter((post) => {
      const matchesTag = activeTag ? post.categories.includes(activeTag) : true;
      if (!q) return matchesTag;
      const haystack = normalize(
        [post.title, post.description, post.categories.join(" ")].join(" ")
      );
      return matchesTag && haystack.includes(q);
    });
  }, [posts, query, activeTag]);

  return (
    <div className="search-panel">
      {showSearch && (
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search titles, descriptions and tags"
          aria-label="Search posts"
        />
      )}
      <p className="tag-filter">
        <span>Tag:</span>{" "}
        <button type="button" aria-pressed={!activeTag} onClick={() => setActiveTag("")}>
          all
        </button>
        {tags.map(({ tag, count }) => (
          <span key={tag}>
            {" "}
            <button
              type="button"
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(activeTag === tag ? "" : tag)}
            >
              {tag} ({count})
            </button>
          </span>
        ))}
      </p>

      <PostList posts={filtered} />
      {filtered.length === 0 && <p className="muted">No posts match that search.</p>}
    </div>
  );
}
