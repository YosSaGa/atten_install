import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../i18n';
import { useReveal } from '../motion';
import { AnimatedText } from './AnimatedText';
import { PhoneMockup, type PhoneScreen } from './PhoneMockup';
import { SectionKicker } from './SectionKicker';

const steps: { screen: PhoneScreen; key: 'screens.1.title' | 'screens.2.title' | 'screens.3.title' | 'screens.4.title' }[] = [
  { screen: 'attendance', key: 'screens.1.title' },
  { screen: 'jobs', key: 'screens.2.title' },
  { screen: 'working', key: 'screens.3.title' },
  { screen: 'report', key: 'screens.4.title' },
];

function ScreenCard({
  screen,
  title,
  index,
}: {
  screen: PhoneScreen;
  title: string;
  index: number;
}) {
  const reveal = useReveal({ delay: index * 0.05, y: 18, amount: 0.15 });
  const handset = useReveal({ delay: 0.1 + index * 0.05, y: 32, rotateX: 9, scale: 0.97, amount: 0.12 });

  return (
    <motion.article className="screen-card" {...reveal}>
      <span className="screen-ghost" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="screen-step">
        <span className="screen-num">{index + 1}</span>
        <h3>{title}</h3>
      </div>
      <div style={{ perspective: 900, width: '100%', display: 'grid', justifyItems: 'center' }}>
        <motion.div style={{ width: '100%', display: 'grid', justifyItems: 'center', transformOrigin: 'center bottom' }} {...handset}>
          <PhoneMockup screen={screen} />
        </motion.div>
      </div>
    </motion.article>
  );
}

export function Screens() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const head = useReveal({ y: 18 });

  return (
    <section className="section screens" id="screens">
      <div className="wrap">
        <div className="section-head">
          <motion.div {...head}>
            <SectionKicker index="02" />
            <p className="eyebrow">{t('screens.eyebrow')}</p>
            <h2 className="display">
              <AnimatedText text={t('screens.title')} />
            </h2>
          </motion.div>
          <AnimatedText as="p" className="section-lead" text={t('screens.lead')} variant="body" delay={0.15} stagger={0.012} />
        </div>

        <div className="screen-journey">
          <motion.div
            className="screen-route"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="screen-grid">
            {steps.map((step, index) => (
              <ScreenCard
                key={step.screen}
                screen={step.screen}
                title={t(step.key)}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
