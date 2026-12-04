import { motion } from 'framer-motion';
import { CloudOff, Info, KeyRound, ShieldCheck, Smartphone, TriangleAlert, Wifi } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useReveal } from '../motion';
import { AnimatedText } from './AnimatedText';
import { useVersion } from '../version';
import { SectionKicker } from './SectionKicker';

type Req = {
  icon: typeof Smartphone;
  title: string;
  desc: string;
};

function ReqItem({ item, index }: { item: Req; index: number }) {
  const Icon = item.icon;
  const reveal = useReveal({ delay: index * 0.07, y: 22, amount: 0.4 });

  return (
    <motion.div className="req-item" {...reveal}>
      <span className="req-icon">
        <Icon size={19} strokeWidth={2} />
      </span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
    </motion.div>
  );
}

export function Requirements() {
  const { t } = useLanguage();
  const { data } = useVersion();
  const head = useReveal({ y: 18 });
  const notes = useReveal({ x: 26, y: 0, delay: 0.15, amount: 0.3 });

  const androidTitle = data?.minAndroid
    ? t('requirements.android').replace('{version}', data.minAndroid)
    : 'Android';

  const items = [
    {
      icon: Smartphone,
      title: androidTitle,
      desc: t('requirements.androidDesc'),
    },
    {
      icon: ShieldCheck,
      title: t('requirements.source.title'),
      desc: t('requirements.source.desc'),
    },
    {
      icon: KeyRound,
      title: t('requirements.account.title'),
      desc: t('requirements.account.desc'),
    },
    {
      icon: Wifi,
      title: t('requirements.network.title'),
      desc: t('requirements.network.desc'),
    },
  ];

  return (
    <section className="section requirements" id="requirements">
      <div className="wrap">
        <div className="requirements-grid">
          <div>
            <motion.div {...head}>
              <SectionKicker index="05" />
              <p className="eyebrow">{t('requirements.eyebrow')}</p>
              <h2 className="display">
                <AnimatedText text={t('requirements.title')} />
              </h2>
            </motion.div>

            <div className="req-list">
              {items.map((item, index) => (
                <ReqItem item={item} index={index} key={item.title} />
              ))}
            </div>
          </div>

          <motion.aside className="notes-panel" {...notes}>
            <span className="notes-glow" aria-hidden="true" />
            <p className="eyebrow eyebrow--light">{t('requirements.notesTitle')}</p>
            <ul>
              <li>
                <Info size={18} />
                <span>{t('requirements.note1')}</span>
              </li>
              <li>
                <TriangleAlert size={18} />
                <span>{t('requirements.note2')}</span>
              </li>
              <li>
                <CloudOff size={18} />
                <span>{t('requirements.note3')}</span>
              </li>
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
