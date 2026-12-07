import GLYPHS from './handwriting-glyphs';

// Ankit's own handwriting, traced from a photo. Drawn in currentColor,
// which the stylesheet sets to the magenta ink (--ink).

function Glyph({ name }) {
  const g = GLYPHS[name];
  return (
    <svg className="hand-glyph" viewBox={`0 0 ${g.w} ${g.h}`} aria-hidden="true">
      <path d={g.d} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function HandNumber({ n, className = '' }) {
  return (
    <span className={`hand hand-number ${className}`} role="img" aria-label={String(n)}>
      {String(n)
        .split('')
        .map((digit, i) => (
          <Glyph key={i} name={digit} />
        ))}
    </span>
  );
}

export function HandEpisode({ n }) {
  return (
    <span className="hand hand-episode" role="img" aria-label={`Episode ${n}`}>
      <span className="hand-word">
        <Glyph name="episode" />
      </span>
      <span className="hand-number">
        {String(n)
          .split('')
          .map((digit, i) => (
            <Glyph key={i} name={digit} />
          ))}
      </span>
    </span>
  );
}
