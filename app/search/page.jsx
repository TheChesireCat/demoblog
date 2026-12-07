import { getPostMeta, getTagCounts } from '@/lib/posts';
import PostSearch from '@/app/components/PostSearch';

export const metadata = {
  title: 'Search | Ankit Ramakrishnan'
};

export default function SearchPage() {
  const posts = getPostMeta();

  return (
    <div className="shell">
      <h1 className="page-title">Search</h1>
      <PostSearch posts={posts} tags={getTagCounts(posts)} />
    </div>
  );
}
