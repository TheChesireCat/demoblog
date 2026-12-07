import Link from 'next/link';
import { HandNumber } from './Handwriting';

export default function PostList({ posts, headingLevel = 2 }) {
  const Title = `h${headingLevel}`;
  return (
    <ol className="episodes" reversed>
      {posts.map((post) => (
        <li key={post.slug} className="episode">
          <HandNumber n={post.episode} className="episode-number" />
          <div className="episode-text">
            <Title className="episode-title">
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </Title>
            <p className="meta">
              <time dateTime={post.date}>{post.displayDate}</time>
              {post.categories.map((tag) => (
                <span key={tag}>
                  {' · '}
                  <Link href={`/posts?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
                </span>
              ))}
            </p>
            <p className="episode-description">{post.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
