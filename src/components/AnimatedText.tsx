import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion';
import { useLanguage } from '../i18n';

type Props = {
  text: string;
  as?: 'span' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
  variant?: 'display' | 'body';
};

function segment(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'word' });
    return [...segmenter.segment(text)].map((part) => part.segment);
  }
  return text.split(/(\s+)/);
}

/**
 * Word-by-word entrance for headings and lead paragraphs. Thai is split with
 * Intl.Segmenter so combining marks stay inside one word.
 */
export function AnimatedText({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.045,
  amount = 0.5,
  variant = 'display',
}: Props) {
  const reduce = useReducedMotion();
  const { languageChanged } = useLanguage();
  const Root = as === 'p' ? motion.p : motion.span;

  if (reduce || languageChanged) {
    const Text = as;
    return <Text className={className}>{text}</Text>;
  }

  const display = variant === 'display';
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: {
      opacity: 0,
      y: display ? '0.55em' : '0.32em',
      rotate: display ? 1.4 : 0,
      filter: display ? 'blur(6px)' : 'blur(0px)',
    },
    show: {
      opacity: 1,
      y: 0,
      rotate: 0,
      filter: 'blur(0px)',
      transition: { duration: display ? 0.62 : 0.45, ease: EASE },
    },
  };

  return (
    <Root
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {segment(text).map((part, index) =>
        /^\s+$/.test(part) ? (
          <span key={`space-${index}`}>{part}</span>
        ) : (
          <motion.span className="word" variants={word} key={`${part}-${index}`}>
            {part}
          </motion.span>
        ),
      )}
    </Root>
  );
}
