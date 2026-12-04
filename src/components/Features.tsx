import { motion, useReducedMotion } from 'framer-motion';
import { Camera, FileDown, ReceiptText, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLanguage } from '../i18n';
import { useReveal, useTilt } from '../motion';
import { AnimatedText } from './AnimatedText';
import { SectionKicker } from './SectionKicker';

type Feature = {
  icon: typeof Camera;
  title: string;
  desc: string;
  visual: ReactNode;
};

function TimelineVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="fv-timeline" aria-hidden="true">
      {[0, 1, 2, 3].map((step) => (
        <motion.span
          key={step}
          className={step === 0 ? 'is-done' : ''}
          initial={reduce ? false : { opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: step * 0.09, duration: reduce ? 0 : 0.4, ease: 'backOut' }}
        >
          {step === 0 ? <Camera size={8} /> : <i />}
        </motion.span>
      ))}
    </div>
  );
}

function JobVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="fv-job" aria-hidden="true">
      <motion.span
        className="fv-job-strip"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduce ? 0 : 0.7, ease: 'easeOut' }}
      />
      <div className="fv-job-row">
        <strong>JOB-0001</strong>
        <span>IN PROGRESS</span>
      </div>
      <motion.span
        className="fv-job-line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.25, ease: 'easeOut' }}
      />
    </div>
  );
}

function PayVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="fv-pay" aria-hidden="true">
      <span className="fv-pay-formula">Base ÷ 30 ÷ 8</span>
      <span className="fv-pay-bar">
        <motion.i
          initial={reduce ? false : { width: 0 }}
          whileInView={{ width: '64%' }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.15, ease: 'easeOut' }}
        />
      </span>
      <span className="fv-pay-note">ESTIMATE</span>
    </div>
  );
}

function PdfVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="fv-pdf" aria-hidden="true">
      <span className="fv-pdf-icon">
        <FileDown size={13} />
      </span>
      <span className="fv-pdf-lines">
        {[0, 1, 2].map((line) => (
          <motion.i
            key={line}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.1 + line * 0.1, ease: 'easeOut' }}
          />
        ))}
      </span>
      <span className="fv-pdf-tag">PDF</span>
    </div>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const Icon = feature.icon;
  const reveal = useReveal({ delay: index * 0.08, y: 30, rotateX: 7, amount: 0.2 });
  const tilt = useTilt(5);

  return (
    <motion.div className="feature-reveal" {...reveal}>
      <motion.article className="feature-card" {...tilt}>
        <div className="feature-top">
          <span className="feature-icon">
            <Icon size={20} strokeWidth={2} />
          </span>
          <span className="feature-num">0{index + 1}</span>
        </div>
        <h3>{feature.title}</h3>
        <p>{feature.desc}</p>
        {feature.visual}
      </motion.article>
    </motion.div>
  );
}

export function Features() {
  const { t } = useLanguage();
  const head = useReveal({ y: 18 });

  const features: Feature[] = [
    {
      icon: Camera,
      title: t('features.1.title'),
      desc: t('features.1.desc'),
      visual: <TimelineVisual />,
    },
    {
      icon: Wrench,
      title: t('features.2.title'),
      desc: t('features.2.desc'),
      visual: <JobVisual />,
    },
    {
      icon: ReceiptText,
      title: t('features.3.title'),
      desc: t('features.3.desc'),
      visual: <PayVisual />,
    },
    {
      icon: FileDown,
      title: t('features.4.title'),
      desc: t('features.4.desc'),
      visual: <PdfVisual />,
    },
  ];

  return (
    <section className="section features" id="features">
      <div className="wrap">
        <div className="section-head">
          <motion.div {...head}>
            <SectionKicker index="01" />
            <p className="eyebrow">{t('features.eyebrow')}</p>
            <h2 className="display">
              <AnimatedText text={t('features.title')} />
            </h2>
          </motion.div>
          <AnimatedText as="p" className="section-lead" text={t('features.lead')} variant="body" delay={0.15} stagger={0.012} />
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <FeatureCard feature={feature} index={index} key={feature.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
