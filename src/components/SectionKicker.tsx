import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion';

/**
 * Small technical index above every section heading. The rule draws in on
 * scroll, which gives each section a consistent, quiet entrance cue.
 */
export function SectionKicker({ index }: { index: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="section-kicker" aria-hidden="true">
      <span className="section-kicker-num">{index}</span>
      <motion.span
        className="section-kicker-rule"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
      />
      <span className="section-kicker-dot" />
    </div>
  );
}
