import { useReducedMotion } from 'framer-motion';

/**
 * Full-bleed capability ticker that closes the hero. Two identical groups make
 * the loop seamless; reduced motion freezes it and the duplicate stays hidden
 * behind overflow.
 */
export function Ticker({ items }: { items: string[] }) {
  const reduce = useReducedMotion();

  const group = (copy: number) => (
    <div className="ticker-group" key={copy}>
      {items.map((item, index) => (
        <span className="ticker-item" key={`${copy}-${index}`}>
          {item}
          <i className="ticker-sep" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker" aria-hidden="true">
      <div className={`ticker-track${reduce ? ' is-static' : ''}`}>
        {group(0)}
        {group(1)}
      </div>
    </div>
  );
}
