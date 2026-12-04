import { motion, useScroll, useSpring } from 'framer-motion';
import { DownloadSection } from './components/Download';
import { Faq } from './components/Faq';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Install } from './components/Install';
import { Requirements } from './components/Requirements';
import { Screens } from './components/Screens';
import { LanguageProvider, useLanguage } from './i18n';
import { VersionProvider } from './version';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Site() {
  const { t } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Features />
        <Screens />
        <Install />
        <DownloadSection />
        <Requirements />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <VersionProvider>
        <Site />
      </VersionProvider>
    </LanguageProvider>
  );
}
