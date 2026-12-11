import { animate, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, KeyRound, MapPin, Smartphone, Tag } from 'lucide-react';
import { useEffect, useRef, type MouseEvent } from 'react';
import { useLanguage } from '../i18n';
import { useVersion } from '../version';
import { useMagnetic } from '../motion';
import heroOrbit from '../assets/img/hero-orbit.webp';
import { AnimatedText } from './AnimatedText';
import { PhoneMockup } from './PhoneMockup';
import { Ticker } from './Ticker';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLanguage();
  const { data } = useVersion();
  const reduce = useReducedMotion();
  const magnetic = useMagnetic(6);
  const stopScrollRef = useRef<() => void>(() => {});

  useEffect(() => () => stopScrollRef.current(), []);

  function scrollToDownload(event: MouseEvent<HTMLAnchorElement>) {
    if (reduce || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = document.getElementById('download');
    if (!destination) return;

    event.preventDefault();
    stopScrollRef.current();
    const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const target = Math.max(0, destination.getBoundingClientRect().top + window.scrollY - scrollPadding);
    const animation = animate(window.scrollY, target, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (top) => window.scrollTo({ top, behavior: 'instant' }),
      onComplete: () => stopScrollRef.current(),
    });
    const stop = () => {
      animation.stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
      stopScrollRef.current = () => {};
    };
    stopScrollRef.current = stop;
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    if (window.location.hash !== '#download') history.pushState(null, '', '#download');
  }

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

  const tickerItems = [
    t('features.1.title'),
    t('features.2.title'),
    t('features.3.title'),
    t('features.4.title'),
    t('install.title'),
    'Cirrus Marine Group',
  ];

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-grid" />
        <span className="hero-glow" />
        <span className="hero-ghost">EMS</span>
        <span className="hero-rail hero-rail--left" />
        <span className="hero-rail hero-rail--right" />
      </div>

      <div className="wrap hero-inner">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.p className="hero-status" variants={item}>
            <span className="hero-status-dot" aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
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
            <motion.a
              className="btn btn--teal btn--lg"
              href="#download"
              onClick={scrollToDownload}
              {...magnetic}
            >
              <ArrowDown size={18} strokeWidth={2.3} />
              {t('hero.primary')}
            </motion.a>
            <a className="btn btn--ghost btn--lg" href="#features">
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
          initial={reduce ? undefined : { opacity: 0, scale: 0.86, y: 64, rotate: 4 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.15, delay: 0.15, ease }}
        >
          <span className="hero-glow-phone" aria-hidden="true" />
          <motion.img
            className="hero-orbit"
            src={heroOrbit}
            alt=""
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 0.76, rotate: -28 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ duration: reduce ? 0 : 1.7, delay: 0.15, ease }}
          />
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
          <span className="hero-sweep" aria-hidden="true" />

          <motion.div
            className="hero-phone-wrap"
            style={reduce ? undefined : { y: phoneY, rotate: phoneTilt }}
          >
            <motion.div
              className="hero-device-entrance"
              initial={reduce ? false : { rotateY: -35, rotateX: 8, scale: 0.9 }}
              animate={{ rotateY: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: reduce ? 0 : 1.5, delay: 0.2, ease }}
            >
              <PhoneMockup screen="attendance" live className="hero-phone" />
            </motion.div>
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
          <span className="hero-demo">{t('hero.demo')}</span>
        </motion.div>
      </div>

      <motion.div
        className="wrap hero-foot"
        initial={reduce ? undefined : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease }}
      >
        <a className="hero-scroll" href="#features">
          <span className="hero-scroll-line" aria-hidden="true">
            <i />
          </span>
          {t('hero.scroll')}
        </a>
        <p className="hero-meta">
          Android 7.0+
          {data?.version && (
            <>
              <span aria-hidden="true">/</span> v{data.version}
            </>
          )}
          <span aria-hidden="true">/</span> arm64-v8a
        </p>
      </motion.div>

      <Ticker items={tickerItems} />
    </section>
  );
}
