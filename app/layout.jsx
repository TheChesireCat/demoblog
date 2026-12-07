import Script from 'next/script';
import './globals.css';
import SiteHeader from './components/SiteHeader';
import { withBase } from '@/lib/posts';

export const metadata = {
  title: 'Ankit Ramakrishnan | Notes, Algorithms, Visualizations',
  description: 'Projects, essays, and data work from Ankit Ramakrishnan.',
  icons: { icon: withBase('/favicon.svg') },
  alternates: { types: { 'application/rss+xml': withBase('/feed.xml') } }
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-PF0NE6Y5H3';
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="ga-setup" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
        </Script>
        <div className="site">
          <SiteHeader />
          <main>{children}</main>
          <footer className="footer">
            <a href={withBase('/feed.xml')}>RSS</a>
            {' · '}
            <a href="https://github.com/TheChesireCat">GitHub</a>
            {' · '}
            <span>{year}</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
