import { getPostMeta } from '@/lib/posts';
import PostList from './components/PostList';

export default function HomePage() {
  const posts = getPostMeta();

  return (
    <div className="shell">
      <section className="intro">
        <h1>Field notes from systems, data, and side quests.</h1>
        <p>
          Algorithms, visualization work, and the occasional long-form story about a problem I
          could not let go. Each post is an episode, numbered in the order I wrote them.
        </p>
      </section>
      <h2 className="section-title">Episodes</h2>
      <PostList posts={posts} headingLevel={3} />
    </div>
  );
}
