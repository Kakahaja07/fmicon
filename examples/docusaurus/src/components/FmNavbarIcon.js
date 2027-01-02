import React from 'react';
import { Heart } from 'fmicon-react';

// Custom navbar item: an fmicon icon that inherits the navbar text colour,
// so it stays visible in light and dark mode.
export default function FmNavbarIcon() {
  return (
    <span
      className="navbar__item"
      title="fmicon"
      style={{ display: 'inline-flex', alignItems: 'center' }}>
      <Heart variant="bold" size={20} color="#e11d48" title="fmicon" />
    </span>
  );
}
