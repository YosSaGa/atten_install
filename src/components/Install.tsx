import { motion } from 'framer-motion';
import { Download, LogIn, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useReveal } from '../motion';
import { AnimatedText } from './AnimatedText';
import { SectionKicker } from './SectionKicker';

type Step = {
  icon: typeof Download;
  title: string;
  desc: string;
};

function InstallStep({ step, index }: { step: Step; index: number }) {
  const Icon = step.icon;
  const reveal = useReveal({ delay: 0.1 + index * 0.12, y: 26, amount: 0.35 });

  return (
    <motion.div className="install-reveal" {...reveal}>
      <div className="install-step" data-step={String(index + 1).padStart(2, '0')}>
        <div className="install-step-top">
          <span className="install-num">0{index + 1}</span>
          <span className="install-icon">
            <Icon size={22} strokeWidth={1.9} />
          </span>
        </div>
        <h3>{step.title}</h3>
        <p>{step.desc}</p>
      </div>
    </motion.div>
  );
}

export function Install() {
  const { t } = useLanguage();
  const head = useReveal({ y: 18 });

  const steps = [
    { icon: Download, title: t('install.1.title'), desc: t('install.1.desc') },
    { icon: ShieldCheck, title: t('install.2.title'), desc: t('install.2.desc') },
    { icon: LogIn, title: t('install.3.title'), desc: t('install.3.desc') },
  ];

  return (
    <section className="install" id="install">
      <span className="install-glow" aria-hidden="true" />
      <span className="install-compass" aria-hidden="true" />

      <div className="wrap">
        <div className="install-head">
          <motion.div {...head}>
            <SectionKicker index="03" />
            <p className="eyebrow">{t('install.eyebrow')}</p>
            <h2 className="display">
              <AnimatedText text={t('install.title')} />
            </h2>
          </motion.div>
          <AnimatedText as="p" text={t('install.lead')} variant="body" delay={0.15} stagger={0.012} />
        </div>

        <div className="install-track">
          <div className="install-grid">
            {steps.map((step, index) => (
              <InstallStep key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
