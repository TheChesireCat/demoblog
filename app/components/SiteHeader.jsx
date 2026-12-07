import Link from 'next/link';
import Logo from './Logo';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <Logo />
        <span>Ankit Ramakrishnan</span>
      </Link>
      <nav className="nav" aria-label="Main">
        <Link href="/posts">Posts</Link>
        <Link href="/categories">Tags</Link>
        <Link href="/about">About</Link>
        <Link href="/search">Search</Link>
      </nav>
    </header>
  );
}
