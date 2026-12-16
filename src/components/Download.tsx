import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  Info,
  Loader2,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n';
import { copyText, usePlatform } from '../lib';
import { useReveal } from '../motion';
import { AnimatedText } from './AnimatedText';
import { SectionKicker } from './SectionKicker';
import {
  fileUrl,
  formatBytes,
  formatDate,
  isEntryAvailable,
  useVersion,
  type DownloadEntry,
} from '../version';

const fallbackEntries: Record<string, DownloadEntry> = {
  'arm64-v8a': {
    abi: 'arm64-v8a',
    label: '',
    file: 'downloads/app-arm64-v8a-release.apk',
    sizeBytes: 0,
    sha256: '',
  },
  'armeabi-v7a': {
    abi: 'armeabi-v7a',
    label: '',
    file: 'downloads/app-armeabi-v7a-release.apk',
    sizeBytes: 0,
    sha256: '',
  },
};

function Checksum({ entry }: { entry: DownloadEntry }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const hasHash = Boolean(entry.sha256);

  async function onCopy() {
    if (!hasHash) return;
    const ok = await copyText(entry.sha256);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="checksum">
      <span className="checksum-label">{t('download.checksum')}</span>
      <code className="checksum-value" title={entry.sha256 || undefined}>
        {hasHash ? `${entry.sha256.slice(0, 14)}…` : '—'}
      </code>
      <button
        type="button"
        className="checksum-copy"
        onClick={onCopy}
        disabled={!hasHash}
        aria-label={`${copied ? t('download.copied') : t('download.copy')} SHA-256 ${entry.sha256}`}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        <span>{copied ? t('download.copied') : t('download.copy')}</span>
      </button>
    </div>
  );
}

function AbiRow({ entry, label }: { entry: DownloadEntry; label: string }) {
  const { t } = useLanguage();
  const available = isEntryAvailable(entry);

  return (
    <div className="abi-row">
      <div className="abi-row-head">
        <div>
          <span className="abi-name">{entry.abi}</span>
          <p className="abi-label">{label}</p>
        </div>
        <div className="abi-row-end">
          <span className="abi-size">{formatBytes(entry.sizeBytes)}</span>
          {available ? (
            <a
              className="abi-download"
              href={fileUrl(entry.file)}
              download
              aria-label={`${t('download.cta')} ${entry.abi}`}
            >
              <Download size={16} />
            </a>
          ) : (
            <span className="abi-download is-disabled" aria-hidden="true">
              <Download size={16} />
            </span>
          )}
        </div>
      </div>
      <Checksum entry={entry} />
    </div>
  );
}

export function DownloadSection() {
  const { t, lang } = useLanguage();
  const { status, data, published, getEntry } = useVersion();
  const { isIOS, isEmulator } = usePlatform();
  const reduce = useReducedMotion();
  const [otherOpen, setOtherOpen] = useState(false);
  const [changelogExpanded, setChangelogExpanded] = useState(false);
  const shell = useReveal({ y: 30, scale: 0.985, amount: 0.15 });
  const specs = useReveal({ y: 16, delay: 0.12, amount: 0.2 });
  const notes = useReveal({ y: 16, delay: 0.18, amount: 0.2 });
  const downloadCard = useReveal({ x: 32, y: 12, scale: 0.97, delay: 0.18, amount: 0.2 });

  const primary = getEntry('arm64-v8a') ?? fallbackEntries['arm64-v8a'];
  const primaryAvailable = isEntryAvailable(primary);

  const statusKey =
    status === 'loading'
      ? 'download.status.loading'
      : status === 'error'
        ? 'download.status.fallback'
        : published
          ? 'download.status.ready'
          : 'download.status.empty';

  const StatusIcon =
    status === 'loading' ? Loader2 : status === 'error' ? AlertTriangle : published ? CheckCircle2 : Info;

  const others = [
    {
      entry: getEntry('armeabi-v7a') ?? fallbackEntries['armeabi-v7a'],
      label: t('download.abi.armv7'),
      key: 'armeabi-v7a',
    },
  ];

  return (
    <section className="section download" id="download">
      <div className="wrap">
        <motion.div className="download-shell" {...shell}>
          <div className="download-info">
            <SectionKicker index="04" />
            <div className="download-title-row">
              <p className="eyebrow">{t('download.eyebrow')}</p>
              {!published && status === 'ready' && (
                <span className="template-badge">{t('download.template')}</span>
              )}
            </div>
            <h2 className="display">
              <AnimatedText text={t('download.title')} />
            </h2>
            <AnimatedText as="p" className="section-lead" text={t('download.lead')} variant="body" delay={0.15} stagger={0.012} />

            <div className={`download-status download-status--${status === 'error' ? 'warn' : published ? 'ok' : 'info'}`} role="status">
              <StatusIcon size={17} className={status === 'loading' ? 'spin' : undefined} />
              <span>{t(statusKey)}</span>
            </div>

            {isIOS && (
              <div className="platform-note">
                <Smartphone size={18} />
                <div>
                  <strong>{t('download.iosTitle')}</strong>
                  <p>{t('download.iosBody')}</p>
                </div>
              </div>
            )}

            {isEmulator && !isIOS && (
              <div className="platform-note platform-note--warn">
                <ShieldAlert size={18} />
                <p>{t('download.emulatorNote')}</p>
              </div>
            )}

            <motion.dl className="version-grid" {...specs}>
              <div>
                <dt>{t('download.version')}</dt>
                <dd>{data ? `v${data.version}` : '—'}</dd>
              </div>
              <div>
                <dt>{t('download.versionCode')}</dt>
                <dd>{data ? data.versionCode : '—'}</dd>
              </div>
              <div>
                <dt>{t('download.released')}</dt>
                <dd>{data ? formatDate(data.releaseDate, lang) : '—'}</dd>
              </div>
              <div>
                <dt>{t('download.lastUpdated')}</dt>
                <dd>{data ? formatDate(data.lastUpdated || data.releaseDate, lang) : '—'}</dd>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <dt>{t('download.android')}</dt>
                <dd>{data?.minAndroid ? `${data.minAndroid}+` : '—'}</dd>
              </div>
            </motion.dl>

            <motion.div className="release-notes" {...notes}>
              <h3>{t('download.releaseNotes')}</h3>
              {data?.changelog && data.changelog.length > 0 ? (
                <>
                  <div className="changelog-list">
                    {(changelogExpanded ? data.changelog : data.changelog.slice(0, 2)).map((entry) => {
                      const items = entry.items[lang] ?? entry.items.en ?? [];
                      return (
                        <div className="changelog-group" key={`${entry.date}-${entry.build ?? ''}`}>
                          <div className="changelog-head">
                            <span className="changelog-date">{formatDate(entry.date, lang)}</span>
                            {entry.build && <span className="changelog-build">{entry.build}</span>}
                          </div>
                          <ul>
                            {items.map((note) => (
                              <li key={note}>{note}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                  {data.changelog.length > 2 && (
                    <button
                      type="button"
                      className="text-link"
                      style={{ background: 'none', border: 0, padding: '8px 0 0', cursor: 'pointer' }}
                      onClick={() => setChangelogExpanded((v) => !v)}
                    >
                      {changelogExpanded
                        ? lang === 'th'
                          ? 'ย่อลง'
                          : lang === 'ms'
                            ? 'Tunjuk sedikit'
                            : 'Show less'
                        : lang === 'th'
                          ? `ดูทั้งหมด (${data.changelog.length})`
                          : lang === 'ms'
                            ? `Lihat semua (${data.changelog.length})`
                            : `Show all updates (${data.changelog.length})`}
                    </button>
                  )}
                </>
              ) : data && data.releaseNotes.length > 0 ? (
                <ul>
                  {data.releaseNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{t('download.noNotes')}</p>
              )}
            </motion.div>

            <a
              className="text-link"
              href={`${import.meta.env.BASE_URL}downloads/version.json`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t('download.versionJson')} (${t('a11y.newTab')})`}
            >
              <FileJson size={16} />
              {t('download.versionJson')}
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="download-actions">
            <motion.div className="primary-download" {...downloadCard}>
              <motion.span
                className="primary-download-glow"
                aria-hidden="true"
                initial={reduce ? false : { x: -110, y: 52, opacity: 0.2 }}
                whileInView={{ x: 0, y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduce ? 0 : 1.05, ease: 'easeOut' }}
              />
              <div className="primary-top">
                <span className="abi-badge">arm64-v8a</span>
                <span className="primary-arch">64-bit</span>
              </div>
              <h3>{t('download.primaryLabel')}</h3>
              <p className="primary-hint">{t('download.primaryHint')}</p>

              <div className="primary-meta">
                <span>
                  {t('download.size')}
                  <strong>{formatBytes(primary.sizeBytes)}</strong>
                </span>
                <span>
                  {t('download.version')}
                  <strong>{data ? data.version : '—'}</strong>
                </span>
              </div>

              {primaryAvailable ? (
                <a className="btn btn--light btn--lg primary-cta" href={fileUrl(primary.file)} download>
                  <Download size={19} />
                  {t('download.cta')}
                </a>
              ) : (
                <span className="btn btn--light btn--lg primary-cta is-disabled" aria-disabled="true">
                  <Download size={19} />
                  {t('download.cta')}
                </span>
              )}

              {!primaryAvailable && <p className="primary-unavailable">{t('download.noFile')}</p>}
              <Checksum entry={primary} />
            </motion.div>

            <div className="other-builds">
              <button
                type="button"
                className="other-toggle"
                aria-expanded={otherOpen}
                aria-controls="other-builds"
                onClick={() => setOtherOpen((value) => !value)}
              >
                <span>{t('download.otherSummary')}</span>
                <motion.span
                  className="other-chevron"
                  animate={{ rotate: otherOpen ? 180 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.24, ease: 'easeOut' }}
                >
                  <ChevronDown size={18} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {otherOpen && (
                  <motion.div
                    id="other-builds"
                    className="other-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, ease: 'easeOut' }}
                  >
                    <p className="other-hint">{t('download.otherHint')}</p>
                    {others.map((item) => (
                      <AbiRow key={item.key} entry={item.entry} label={item.label} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
