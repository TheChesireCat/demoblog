import Link from 'next/link';
import { getPostBySlug, getPostSlugs } from '@/lib/posts';
import Comments from '@/app/components/Comments';
import { HandEpisode } from '@/app/components/Handwriting';

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return {
    title: `${post.title} | Ankit Ramakrishnan`,
    description: post.description
  };
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug);

  return (
    <div className="shell">
      <header className="post-header">
        <HandEpisode n={post.episode} />
        <h1>{post.title}</h1>
        <p className="meta">
          <time dateTime={post.date}>{post.displayDate}</time>
          {post.categories.map((tag) => (
            <span key={tag}>
              {' · '}
              <Link href={`/posts?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
            </span>
          ))}
        </p>
        <p className="post-description">{post.description}</p>
      </header>
      <article className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
      <Comments title={post.title} />
    </div>
  );
}
