import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, KeyRound, MapPin, Smartphone, Tag } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../i18n';
import { fileUrl, isEntryAvailable, useVersion } from '../version';
import { AnimatedText } from './AnimatedText';
import { PhoneMockup } from './PhoneMockup';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLanguage();
  const { data, getEntry } = useVersion();
  const reduce = useReducedMotion();
  const primary = getEntry('arm64-v8a');
  const available = isEntryAvailable(primary);
  const href = available && primary ? fileUrl(primary.file) : '#download';

  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start start', 'end start'],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const phoneTilt = useTransform(scrollYProgress, [0, 1], [0, -2.4]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };

  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      };

  const factList = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.24 } },
  };

  const factItem = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 10, scale: 0.96 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease } },
      };

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-dot-grid" />
      </div>

      <div className="wrap hero-inner">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.p className="eyebrow" variants={item}>
            <span className="eyebrow-dot" aria-hidden="true" />
            {t('hero.eyebrow')}
          </motion.p>

          <h1 className="hero-title display">
            <AnimatedText text={t('hero.title')} delay={0.1} stagger={0.055} amount={0.2} />
          </h1>

          <AnimatedText
            as="p"
            className="hero-lead"
            text={t('hero.lead')}
            variant="body"
            delay={0.3}
            stagger={0.012}
            amount={0.2}
          />

          <motion.div className="hero-actions" variants={item}>
            <a
              className="btn btn--navy btn--lg"
              href={href}
              download={available ? '' : undefined}
            >
              <ArrowDown size={18} strokeWidth={2.3} />
              {t('hero.primary')}
            </a>
            <a className="btn btn--outline btn--lg" href="#features">
              {t('hero.secondary')}
              <ArrowRight size={17} strokeWidth={2.2} />
            </a>
          </motion.div>

          <motion.ul className="hero-facts" variants={factList}>
            <motion.li variants={factItem}>
              <Smartphone size={15} />
              {t('hero.factAndroid')}
            </motion.li>
            {data?.version && (
              <motion.li variants={factItem}>
                <Tag size={15} />
                {t('hero.factVersion')} {data.version}
              </motion.li>
            )}
            <motion.li variants={factItem}>
              <KeyRound size={15} />
              {t('hero.factAccount')}
            </motion.li>
          </motion.ul>
        </motion.div>

        <motion.div
          ref={visualRef}
          className="hero-visual"
          initial={reduce ? undefined : { opacity: 0, scale: 0.96, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease }}
        >
          <motion.span
            className="hero-frame"
            aria-hidden="true"
            style={reduce ? undefined : { y: frameY }}
          >
            <i />
            <i />
            <i />
            <i />
          </motion.span>
          <motion.span
            className="hero-scan"
            aria-hidden="true"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          />

          <motion.div
            className="hero-phone-wrap"
            style={reduce ? undefined : { y: phoneY, rotate: phoneTilt }}
          >
            <PhoneMockup screen="attendance" live className="hero-phone" />
          </motion.div>

          <motion.span
            className="hero-float hero-float--a"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease }}
          >
            <MapPin size={14} />
            Photo + GPS
          </motion.span>
          {data?.version && (
            <motion.span
              className="hero-float hero-float--b"
              initial={reduce ? undefined : { opacity: 0 }}
              animate={reduce ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.84, ease }}
            >
              <span className="hero-float-dot" />
              v{data.version}
            </motion.span>
          )}
        </motion.div>
      </div>
    </section>
  );
}
