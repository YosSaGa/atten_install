import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownToLine } from 'lucide-react';
import { useRef } from 'react';
import groupLogo from '../assets/img/cirrus_group_logo.png';
import { useLanguage } from '../i18n';
import { EASE, useReveal } from '../motion';

export function Footer() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const brand = useReveal({ y: 22, amount: 0.2 });
  const meta = useReveal({ y: 22, delay: 0.1, amount: 0.2 });
  const bottom = useReveal({ y: 14, delay: 0.18, amount: 0.4 });

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], ['14%', '-8%']);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="wrap">
        <div className="footer-top">
          <motion.div className="footer-brand" {...brand}>
            <span className="footer-mark" aria-hidden="true">
              <img src={groupLogo} alt="" width="168" height="48" />
            </span>
            <p className="footer-tagline">{t('footer.tagline')}</p>
          </motion.div>
          <motion.div className="footer-meta" {...meta}>
            <span className="footer-chip">{t('footer.internal')}</span>
            <p>{t('footer.contact')}</p>
            <a className="footer-link" href="#download">
              {t('nav.download')}
              <ArrowDownToLine size={14} />
            </a>
          </motion.div>
        </div>

        <motion.div className="footer-bottom" {...bottom}>
          <p>{t('footer.copyright')}</p>
          <p>{t('footer.note')}</p>
          <p className="footer-package">
            <span>{t('footer.package')}</span> com.cirrusgroup.ems
          </p>
        </motion.div>
      </div>

      <motion.div
        className="footer-wordmark"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, y: 60, clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduce ? 0 : 1, ease: EASE }}
      >
        <motion.span style={reduce ? undefined : { y: wordY }}>CIRRUS EMS</motion.span>
      </motion.div>
    </footer>
  );
}
