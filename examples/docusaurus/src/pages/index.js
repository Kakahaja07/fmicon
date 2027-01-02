import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Home, Heart, SearchNormal, Star } from 'fmicon-react';

export default function HomePage() {
  return (
    <Layout title="fmicon + Docusaurus" description="fmicon icons in a Docusaurus site">
      <main style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <h1>fmicon + Docusaurus</h1>
        <p>Icons in MDX pages and a custom navbar item, visible in light and dark mode.</p>
        <div className="icon-row" style={{ justifyContent: 'center' }}>
          <Home size={32} title="Home" />
          <Heart variant="bold" size={32} color="#e11d48" title="Favourite" />
          <SearchNormal size={32} title="Search" />
          <Star variant="bulk" size={32} color="#f59e0b" title="Starred" />
        </div>
        <Link className="button button--primary button--lg" to="/docs/intro">
          Read the guide
        </Link>
      </main>
    </Layout>
  );
}
