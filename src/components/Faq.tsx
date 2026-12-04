import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n';
import { useReveal } from '../motion';
import { AnimatedText } from './AnimatedText';
import { SectionKicker } from './SectionKicker';

type FaqItemProps = {
  index: number;
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
};

function FaqItem({ index, q, a, isOpen, onToggle }: FaqItemProps) {
  const reduce = useReducedMotion();
  const reveal = useReveal({ delay: index * 0.05, y: 18, amount: 0.4 });

  return (
    <motion.div className={`faq-item${isOpen ? ' is-open' : ''}`} {...reveal}>
      <h3>
        <button
          type="button"
          id={`faq-q-${index}`}
          aria-expanded={isOpen}
          aria-controls={`faq-a-${index}`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <motion.span
            className="faq-plus"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
          >
            <Plus size={18} />
          </motion.span>
        </button>
      </h3>
      <motion.div
        id={`faq-a-${index}`}
        role="region"
        aria-labelledby={`faq-q-${index}`}
        className="faq-a"
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.26, ease: 'easeOut' }}
      >
        <p>{a}</p>
      </motion.div>
    </motion.div>
  );
}

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  const head = useReveal({ y: 18 });

  const items = [
    { q: t('faq.1.q'), a: t('faq.1.a') },
    { q: t('faq.2.q'), a: t('faq.2.a') },
    { q: t('faq.3.q'), a: t('faq.3.a') },
    { q: t('faq.4.q'), a: t('faq.4.a') },
    { q: t('faq.5.q'), a: t('faq.5.a') },
  ];

  return (
    <section className="section faq" id="faq">
      <div className="wrap faq-layout">
        <div className="section-head section-head--faq">
          <motion.div {...head}>
            <SectionKicker index="06" />
            <p className="eyebrow">{t('faq.eyebrow')}</p>
            <h2 className="display">
              <AnimatedText text={t('faq.title')} />
            </h2>
          </motion.div>
          <AnimatedText as="p" className="section-lead" text={t('footer.contact')} variant="body" delay={0.15} stagger={0.012} />
        </div>

        <div className="faq-list">
          {items.map((item, index) => (
            <FaqItem
              key={item.q}
              index={index}
              q={item.q}
              a={item.a}
              isOpen={open === index}
              onToggle={() => setOpen(open === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
