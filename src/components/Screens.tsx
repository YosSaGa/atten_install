import { motion } from 'framer-motion';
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
  const reveal = useReveal({ delay: index * 0.12, y: 65, scale: 0.92, amount: 0.15 });

  return (
    <motion.article className="screen-card" {...reveal}>
      <span className="screen-ghost" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="screen-step">
        <span className="screen-num">{index + 1}</span>
        <h3>{title}</h3>
      </div>
      <PhoneMockup screen={screen} />
    </motion.article>
  );
}

export function Screens() {
  const { t } = useLanguage();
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
    </section>
  );
}
