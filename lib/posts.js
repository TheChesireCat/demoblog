import fs from 'fs';
import path from 'path';

const postsDir = path.join(process.cwd(), 'content', 'posts');

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// "2022-06-06" -> "June 6, 2022", without time-zone surprises.
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function withBase(p) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${base === '/' ? '' : base}${p}`;
}

// Newest first. Each post gets an episode number in order of publication,
// so the first post ever written is Episode 1.
export function getPostMeta() {
  const raw = fs.readFileSync(path.join(postsDir, 'index.json'), 'utf8');
  const posts = JSON.parse(raw);
  const oldestFirst = [...posts].sort((a, b) => (a.date < b.date ? -1 : 1));
  const numbered = oldestFirst.map((post, i) => ({
    ...post,
    episode: i + 1,
    displayDate: formatDate(post.date)
  }));
  return numbered.reverse();
}

export function getPostSlugs() {
  return getPostMeta().map((post) => post.slug);
}

export function getTagCounts(posts = getPostMeta()) {
  const counts = new Map();
  posts.forEach((post) => {
    post.categories.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
  });
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostBySlug(slug) {
  const meta = getPostMeta().find((post) => post.slug === slug);
  if (!meta) {
    throw new Error(`Unknown post slug: ${slug}`);
  }
  let content = fs.readFileSync(path.join(postsDir, `${slug}.html`), 'utf8');
  // Some notebook outputs inject a page-wide `svg { ... !important }` rule to
  // make their plots responsive. Keep it inside the post so it cannot resize
  // the logo or the handwritten numbers.
  content = content.replace(/<style>\s*svg\s*\{/g, '<style>.post-body svg{');
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (basePath) {
    const prefix = basePath === '/' ? '' : basePath;
    const attrRegex = /(src|href)=["']\/(images\/[^"']+)["']/g;
    content = content.replace(attrRegex, `$1="${prefix}/$2"`);
  }
  return { ...meta, content };
}
