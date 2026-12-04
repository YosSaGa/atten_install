import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import logoUrl from '../assets/img/Cirrus_app_logo.svg';
import { useLanguage, type Lang } from '../i18n';
import { EASE } from '../motion';

const links = [
  { id: 'features', key: 'nav.features' },
  { id: 'screens', key: 'nav.screens' },
  { id: 'install', key: 'nav.install' },
  { id: 'download', key: 'nav.download' },
  { id: 'faq', key: 'nav.faq' },
] as const;

const languages: { code: Lang; label: string; short: string }[] = [
  { code: 'th', label: 'ภาษาไทย', short: 'TH' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ms', label: 'Bahasa Melayu', short: 'BM' },
];

function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t('a11y.lang')}>
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          className="lang-btn"
          aria-pressed={lang === item.code}
          aria-label={item.label}
          onClick={() => setLang(item.code)}
        >
          {lang === item.code && (
            <motion.span
              layoutId="lang-pill"
              className="lang-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="lang-btn-label">{item.short}</span>
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, 'change', (value) => {
    const previous = lastY.current;
    lastY.current = value;
    setScrolled(value > 8);

    if (open || value < 160) {
      setHidden(false);
      return;
    }

    if (Math.abs(value - previous) < 5) return;
    setHidden(value > previous && value > 220);
  });

  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}`}
        onFocusCapture={() => setHidden(false)}
      >
        <motion.div
          className="wrap header-inner"
          initial={reduce ? false : { opacity: 0, y: -12 }}
          animate={reduce ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <a className="brand" href="#top" aria-label={t('a11y.logoAlt')}>
            <img className="brand-logo" src={logoUrl} alt="" width="38" height="38" />
            <span className="brand-name">Cirrus EMS</span>
          </a>

          <nav className="header-nav" aria-label={t('a11y.mainNav')}>
            {links.map((link) => (
              <a key={link.id} className="nav-link" href={`#${link.id}`}>
                {t(link.key)}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitch />
            <a className="btn btn--teal btn--sm header-cta" href="#download">
              <ArrowDownToLine size={16} strokeWidth={2.2} />
              <span>{t('nav.cta')}</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t('a11y.menuClose') : t('a11y.menuOpen')}
              onClick={() => setOpen((value) => !value)}
            >
              <motion.span
                style={{ display: 'grid' }}
                animate={{ rotate: reduce ? 0 : open ? 90 : 0 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={reduce ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)', transition: { duration: reduce ? 0 : 0.2 } }}
            transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
          >
            <motion.nav
              className="mobile-nav"
              aria-label={t('a11y.mainNav')}
              variants={
                reduce
                  ? undefined
                  : { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }
              }
              initial={reduce ? undefined : 'hidden'}
              animate={reduce ? undefined : 'show'}
            >
              {links.map((link, index) => (
                <motion.a
                  key={link.id}
                  ref={index === 0 ? firstLinkRef : undefined}
                  className="mobile-nav-link"
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  variants={
                    reduce
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 12 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: EASE } },
                        }
                  }
                >
                  <span className="mobile-nav-num">0{index + 1}</span>
                  <span>{t(link.key)}</span>
                </motion.a>
              ))}
            </motion.nav>
            <a className="btn btn--teal mobile-menu-cta" href="#download" onClick={() => setOpen(false)}>
              <ArrowDownToLine size={18} />
              {t('nav.cta')}
            </a>
            <p className="mobile-menu-note">{t('footer.internal')}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
