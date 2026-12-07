import Link from 'next/link';
import { getPostMeta, getTagCounts } from '@/lib/posts';

export const metadata = {
  title: 'Tags | Ankit Ramakrishnan'
};

// Posts and tags drawn as a bipartite graph, in the style of the
// black-and-white matching figures: posts are filled nodes on the left,
// tags are open nodes on the right, and a line means the post has that tag.
export default function CategoriesPage() {
  const posts = getPostMeta();
  const tags = getTagCounts(posts);
  const rows = Math.max(posts.length, tags.length);
  const rowUnit = 10;
  const yPost = (i) => (i + 0.5 + (rows - posts.length) / 2) * rowUnit;
  const yTag = (j) => (j + 0.5 + (rows - tags.length) / 2) * rowUnit;
  const tagIndex = new Map(tags.map(({ tag }, j) => [tag, j]));

  return (
    <div className="shell">
      <h1 className="page-title">Tags</h1>
      <figure className="tag-graph" style={{ '--rows': rows }}>
        <ul className="tag-graph__posts" style={{ paddingTop: `calc(${(rows - posts.length) / 2} * var(--row))` }}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
        <svg
          className="tag-graph__edges"
          viewBox={`0 0 100 ${rows * rowUnit}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {posts.flatMap((post, i) =>
            post.categories.map((tag) => (
              <line
                key={`${post.slug}-${tag}`}
                x1="0"
                y1={yPost(i)}
                x2="100"
                y2={yTag(tagIndex.get(tag))}
                vectorEffect="non-scaling-stroke"
              />
            ))
          )}
        </svg>
        <ul className="tag-graph__tags" style={{ paddingTop: `calc(${(rows - tags.length) / 2} * var(--row))` }}>
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <Link href={`/posts?tag=${encodeURIComponent(tag)}`}>{tag}</Link>{' '}
              <span className="muted">({count})</span>
            </li>
          ))}
        </ul>
        <figcaption>
          Posts are the filled dots on the left, tags the open dots on the right. A line joins a post to each of its tags.
          Click a post to read it, or a tag to list its posts.
        </figcaption>
      </figure>
    </div>
  );
}
