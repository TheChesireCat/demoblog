"use client";

import { useEffect } from "react";

export default function Comments({ title }) {
  const repo = process.env.NEXT_PUBLIC_UTTERANCES_REPO;

  useEffect(() => {
    if (!repo) return;
    const container = document.getElementById("utterances");
    if (!container) return;

    container.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://utteranc.es/client.js";
    script.async = true;
    script.setAttribute("repo", repo);
    script.setAttribute("issue-term", "title");
    script.setAttribute("label", "blogpost-comment");
    // Follows the reader's system light or dark setting, like the rest of the site.
    script.setAttribute("theme", "preferred-color-scheme");
    script.crossOrigin = "anonymous";
    container.appendChild(script);
  }, [repo, title]);

  if (!repo) return null;

  return (
    <section className="comments">
      <h2>Comments</h2>
      <div id="utterances" />
    </section>
  );
}
