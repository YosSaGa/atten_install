import clsx from 'clsx';
import {
  ArrowLeft,
  Battery,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  History,
  Image as ImageIcon,
  MapPin,
  Plus,
  Search,
  Send,
  Signal,
  User,
  Wallet,
  Wifi,
} from 'lucide-react';
import { useBangkokClock } from '../lib';

export type PhoneScreen = 'attendance' | 'jobs' | 'working' | 'report';

type Props = {
  screen: PhoneScreen;
  live?: boolean;
  className?: string;
};

function StatusBar() {
  return (
    <div className="phone__status">
      <span className="phone__time">9:41</span>
      <span className="phone__status-icons">
        <Signal size={10} strokeWidth={2.4} />
        <Wifi size={10} strokeWidth={2.4} />
        <Battery size={12} strokeWidth={2.4} />
      </span>
    </div>
  );
}

function Dock({ active }: { active: number }) {
  const items = [Clock, History, Wallet, User];
  return (
    <nav className="phone__dock">
      {items.map((Icon, index) => (
        <span key={index} className={clsx('phone__dock-item', index === active && 'is-active')}>
          <Icon size={13} strokeWidth={2.1} />
          <span className="phone__dock-dot" />
        </span>
      ))}
    </nav>
  );
}

function Head({
  title,
  sub,
  back = false,
}: {
  title: string;
  sub?: string;
  back?: boolean;
}) {
  return (
    <div className="app-head">
      <div className="app-head-copy">
        {sub && <p className="app-greeting">{sub}</p>}
        <h3 className="app-name">{title}</h3>
      </div>
      <span className="app-icon-btn">
        {back ? <ArrowLeft size={12} /> : <Bell size={12} />}
      </span>
    </div>
  );
}

function AttendanceScreen({ live }: { live: boolean }) {
  const clock = useBangkokClock();
  const time = live ? clock.time : '08:02:14';
  const date = live ? clock.date : 'Tuesday, 04 Dec';

  return (
    <div className="app">
      <Head title="Attendance" sub="Good morning, Somchai Demo" />
      <div className="app-hero">
        <div className="app-hero-top">
          <span className="app-hero-label">BANGKOK · {date.toUpperCase()}</span>
          <span className="app-chip app-chip--teal">OPEN</span>
        </div>
        <p className="app-clock" aria-hidden="true">
          {time}
        </p>
        <p className="app-hero-note">Scan window closes at 23:00</p>
        <div className="app-scan">
          <span className="app-scan-pulse" aria-hidden="true" />
          <span className="app-scan-ring" aria-hidden="true" />
          <span className="app-checkin">
            <Clock size={15} strokeWidth={2.2} />
            CHECK IN
          </span>
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">
          <span>Today&apos;s timeline</span>
          <span className="app-muted">08:00–17:00</span>
        </div>
        <div className="app-timeline">
          {[
            ['Check in', '08:01', true],
            ['Break', '—', false],
            ['Resume', '—', false],
            ['Check out', '—', false],
          ].map(([label, value, done]) => (
            <div key={String(label)} className={clsx('app-timeline-row', done && 'is-done')}>
              <span className="app-timeline-dot">{done ? <Check size={7} /> : null}</span>
              <span className="app-timeline-label">{label}</span>
              <span className="app-timeline-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="app-note">
        <MapPin size={10} /> Photo and GPS required
      </p>
    </div>
  );
}

function JobsScreen() {
  return (
    <div className="app">
      <Head title="Job Codes" sub="Technician" />
      <div className="app-search">
        <Search size={11} />
        <span>Search job or vessel</span>
      </div>
      <div className="app-chips">
        <span className="app-chip is-on">All</span>
        <span className="app-chip">In progress</span>
        <span className="app-chip">Scheduled</span>
      </div>

      <div className="app-job">
        <div className="app-job-strip">IN PROGRESS · YOUR JOB</div>
        <div className="app-job-body">
          <div>
            <p className="app-job-code">JOB-0001</p>
            <p className="app-job-title">Deck maintenance</p>
            <p className="app-job-meta">08:00–17:00 · Demo vessel</p>
          </div>
          <ChevronRight size={13} />
        </div>
      </div>

      <div className="app-job app-job--scheduled">
        <div className="app-job-strip">SCHEDULED</div>
        <div className="app-job-body">
          <div>
            <p className="app-job-code">JOB-0002</p>
            <p className="app-job-title">Engine room check</p>
            <p className="app-job-meta">Tomorrow · 08:00–12:00</p>
          </div>
          <ChevronRight size={13} />
        </div>
      </div>

      <div className="app-schedule">
        <CalendarDays size={12} />
        <span>Weekly schedule</span>
        <span className="app-muted">View</span>
      </div>
    </div>
  );
}

function WorkingScreen() {
  return (
    <div className="app">
      <Head title="Job detail" back />
      <div className="app-active">
        <div className="app-hero-top">
          <span className="app-chip app-chip--teal">IN PROGRESS</span>
          <span className="app-hero-label">JOB-0001</span>
        </div>
        <p className="app-active-title">Deck maintenance</p>
        <p className="app-active-timer">02:14:38</p>
        <div className="app-active-meta">
          <span>Break 0m / 1h</span>
          <span>Started 08:01</span>
        </div>
        <div className="app-bar">
          <span style={{ width: '12%' }} />
        </div>
        <div className="app-actions">
          <span className="app-btn app-btn--ghost">Take break</span>
          <span className="app-btn app-btn--light">Finish job</span>
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">
          <span>This week</span>
          <span className="app-muted">Mon–Sun</span>
        </div>
        <div className="app-week">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <span key={index} className={clsx('app-day', index === 1 && 'is-today', index < 2 && 'has-job')}>
              {day}
              <i />
            </span>
          ))}
        </div>
      </div>
      <p className="app-note">
        <Clock size={10} /> Report required after this shift
      </p>
    </div>
  );
}

function ReportScreen() {
  return (
    <div className="app">
      <Head title="Work report" sub="JOB-0001 · Deck maintenance" back />
      <div className="app-card">
        <div className="app-card-head">
          <span>Photos</span>
          <span className="app-muted">2 of 4</span>
        </div>
        <div className="app-photos">
          <span className="app-photo app-photo--a">
            <ImageIcon size={12} />
          </span>
          <span className="app-photo app-photo--b">
            <ImageIcon size={12} />
          </span>
          <span className="app-photo app-photo--add">
            <Plus size={12} />
          </span>
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">
          <span>Work notes</span>
        </div>
        <div className="app-lines">
          <span />
          <span />
          <span className="is-short" />
        </div>
      </div>

      <div className="app-report-row">
        <span>Signature</span>
        <Check size={11} />
      </div>

      <span className="app-submit">
        <Send size={11} /> Submit report
      </span>
      <p className="app-note app-note--center">At least 1 photo is required</p>
    </div>
  );
}

export function PhoneMockup({ screen, live = false, className }: Props) {
  return (
    <div className={clsx('phone', `phone--${screen}`, className)} aria-hidden="true">
      <div className="phone__screen">
        <StatusBar />
        <div className="phone__app">
          {screen === 'attendance' && <AttendanceScreen live={live} />}
          {screen === 'jobs' && <JobsScreen />}
          {screen === 'working' && <WorkingScreen />}
          {screen === 'report' && <ReportScreen />}
        </div>
        <Dock active={screen === 'attendance' ? 0 : screen === 'jobs' ? 0 : screen === 'working' ? 0 : 1} />
      </div>
    </div>
  );
}
