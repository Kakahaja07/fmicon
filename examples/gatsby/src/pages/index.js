import * as React from 'react';
import { Home, Heart, SearchNormal, Notification, Setting2, Star } from 'fmicon-react';

const pageStyles = {
  fontFamily: 'system-ui, sans-serif',
  maxWidth: 720,
  margin: '0 auto',
  padding: '3rem 1rem',
  lineHeight: 1.6,
};
const rowStyles = { display: 'flex', gap: '1rem', alignItems: 'center', margin: '1rem 0' };

export default function IndexPage() {
  return (
    <main style={pageStyles}>
      <h1>fmicon + Gatsby</h1>
      <p>
        Icons from <code>fmicon-react</code> render during Gatsby's server-side
        build — no extra config needed.
      </p>

      {/* Labelled, meaningful icon */}
      <div style={rowStyles}>
        <Heart variant="bold" size={32} color="#e11d48" title="Favourite" />
        <span>Labelled icon (announced as “Favourite”)</span>
      </div>

      {/* Decorative icons: no title, hidden from assistive tech */}
      <div style={rowStyles} aria-hidden="true">
        <Home size={28} />
        <SearchNormal size={28} />
        <Notification size={28} />
        <Setting2 size={28} />
        <Star variant="bulk" size={28} color="#f59e0b" />
      </div>

      <h2>Sizes</h2>
      <div style={rowStyles} aria-hidden="true">
        <Star size={16} />
        <Star size={24} />
        <Star size={32} />
        <Star size={48} />
      </div>

      <h2>Styles</h2>
      <div style={rowStyles} aria-hidden="true">
        <Heart variant="linear" size={28} />
        <Heart variant="outline" size={28} />
        <Heart variant="bold" size={28} />
        <Heart variant="bulk" size={28} />
      </div>
    </main>
  );
}

export const Head = () => <title>fmicon + Gatsby</title>;
