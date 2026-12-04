import { motion } from 'framer-motion';
import { Camera, FileDown, ReceiptText, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLanguage } from '../i18n';
import { useReveal, useTilt } from '../motion';
import { AnimatedText } from './AnimatedText';

type Feature = {
  icon: typeof Camera;
  title: string;
  desc: string;
  visual: ReactNode;
};

function TimelineVisual() {
  return (
    <div className="fv-timeline" aria-hidden="true">
      {[0, 1, 2, 3].map((step) => (
        <span key={step} className={step === 0 ? 'is-done' : ''}>
          {step === 0 ? <Camera size={8} /> : <i />}
        </span>
      ))}
    </div>
  );
}

function JobVisual() {
  return (
    <div className="fv-job" aria-hidden="true">
      <span className="fv-job-strip" />
      <div className="fv-job-row">
        <strong>JOB-0001</strong>
        <span>IN PROGRESS</span>
      </div>
      <span className="fv-job-line" />
    </div>
  );
}

function PayVisual() {
  return (
    <div className="fv-pay" aria-hidden="true">
      <span className="fv-pay-formula">Base ÷ 30 ÷ 8</span>
      <span className="fv-pay-bar">
        <i />
      </span>
      <span className="fv-pay-note">ESTIMATE</span>
    </div>
  );
}

function PdfVisual() {
  return (
    <div className="fv-pdf" aria-hidden="true">
      <span className="fv-pdf-icon">
        <FileDown size={13} />
      </span>
      <span className="fv-pdf-lines">
        <i />
        <i />
        <i />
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
