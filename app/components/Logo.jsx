// The smallest solved Infinite Loop level is two end tiles facing each other.
// It is also the smallest network: two nodes and an edge, drawn like the
// black and white nodes in the matching figures.
export default function Logo({ className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 40 16" aria-hidden="true">
      <line x1="7" y1="8" x2="33" y2="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="7" cy="8" r="5.5" fill="currentColor" />
      <circle cx="33" cy="8" r="5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
