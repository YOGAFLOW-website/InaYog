import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Lock, LogOut, Play } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { SampleReports } from '../components/SampleReports';
import { useAuth } from '../context/AuthContext';
import { EIGHT_WEEK_PROGRAM, TODAY_SESSION } from '../data/programData';
import './DashboardPage.css';

export function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'program' | 'reports'>('program');

  const displayName = user?.name || 'Member';
  const sessionsDone = user?.sessionsDone ?? 17;
  const planLabel = user?.plan === 'monthly' ? 'Monthly · ₹499' : '3 months · ₹999';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dash-shell">
      <header className="dash-header">
        <div className="container dash-header__inner">
          <Link to="/" aria-label="InaYog home">
            <BrandMark variant="color" size="sm" />
          </Link>

          <nav className="dash-tabs" aria-label="Dashboard sections">
            <button
              type="button"
              className={`dash-tab ${tab === 'program' ? 'is-active' : ''}`}
              onClick={() => setTab('program')}
            >
              Program
            </button>
            <button
              type="button"
              className={`dash-tab ${tab === 'reports' ? 'is-active' : ''}`}
              onClick={() => setTab('reports')}
            >
              Reports
            </button>
          </nav>

          <div className="dash-header__right">
            <span className="dash-plan-chip">{planLabel}</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
              <LogOut size={15} aria-hidden="true" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container dash-main">
        {/* Top greeting row */}
        <section className="dash-greet">
          <div>
            <p className="dash-greet__kicker">Welcome back, {displayName}</p>
            <h1 className="t-display-l">
              {tab === 'program' ? 'Your 8-week program' : 'Your practice reports'}
            </h1>
          </div>

          <div className="dash-stats">
            <div className="dash-stat">
              <span className="dash-stat__num">Week {user?.currentWeek ?? 3}</span>
              <span className="dash-stat__label">of 8 weeks</span>
            </div>
            <div className="dash-stat">
              <span className="dash-stat__num">{sessionsDone}/56</span>
              <span className="dash-stat__label">sessions done</span>
            </div>
          </div>
        </section>

        {tab === 'program' ? (
          <>
            {/* Today's session launcher */}
            <section className="today-card">
              <div className="today-card__left">
                <div className="today-card__eyebrow">
                  <span>Today’s session</span>
                  <span className="today-dot" aria-hidden="true" />
                  <span>
                    Week {TODAY_SESSION.week} · Day {TODAY_SESSION.day}
                  </span>
                </div>
                <h2 className="t-title today-card__title">{TODAY_SESSION.title}</h2>
                <p className="today-card__meta">
                  <span>
                    <Clock size={15} aria-hidden="true" /> {TODAY_SESSION.durationMin} minutes
                  </span>
                  <span>
                    <Calendar size={15} aria-hidden="true" /> {TODAY_SESSION.asanas.length} asanas
                  </span>
                  <span>
                    <Lock size={14} aria-hidden="true" /> Video stays on your device
                  </span>
                </p>

                <div className="today-card__actions">
                  <Link
                    to={`/dashboard/practice/${TODAY_SESSION.id}`}
                    className="btn btn--primary btn--lg"
                  >
                    <Play size={16} fill="currentColor" aria-hidden="true" />
                    <span>Open session</span>
                  </Link>
                  <button
                    type="button"
                    className="btn btn--secondary-dark"
                    onClick={() => setTab('reports')}
                  >
                    View sample report
                  </button>
                </div>
              </div>

              <div className="today-card__list">
                <p className="today-card__list-title">In this session</p>
                <ul>
                  {TODAY_SESSION.asanas.map((a, i) => (
                    <li key={a.id} className="asana-row">
                      <span className="asana-row__num">{i + 1}</span>
                      <div className="asana-row__info">
                        <span className="asana-row__name">{a.name}</span>
                        <span className="asana-row__focus">{a.focus}</span>
                      </div>
                      <span className="asana-row__hold">{a.holdSeconds}s</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Full 8-week curriculum */}
            <section className="weeks-section">
              <div className="weeks-head">
                <h2 className="t-title">All 8 weeks</h2>
                <p className="t-small" style={{ color: 'var(--deep-teal)' }}>
                  Holds grow gradually each week. Repeat any session whenever you like.
                </p>
              </div>

              <div className="weeks-grid">
                {EIGHT_WEEK_PROGRAM.map((wk) => {
                  const pct = Math.round((wk.completedSessions / wk.sessionsCount) * 100);
                  return (
                    <article
                      key={wk.week}
                      className={`week-card ${wk.status === 'current' ? 'is-current' : ''}`}
                    >
                      <div className="week-card__top">
                        <span className="week-card__num">Week {wk.week}</span>
                        {wk.status === 'completed' && (
                          <span className="week-status week-status--done">
                            <CheckCircle2 size={14} aria-hidden="true" />
                            Done
                          </span>
                        )}
                        {wk.status === 'current' && (
                          <span className="week-status week-status--current">In progress</span>
                        )}
                        {wk.status === 'upcoming' && (
                          <span className="week-status">Upcoming</span>
                        )}
                      </div>

                      <h3 className="week-card__title">{wk.title}</h3>
                      <p className="week-card__summary">{wk.summary}</p>

                      <div className="week-card__meta">
                        <span>{wk.holdRange}</span>
                        <span>~{wk.avgMinutes} min / day</span>
                      </div>

                      <div className="week-bar" aria-label={`${wk.completedSessions} of ${wk.sessionsCount} sessions completed`}>
                        <div className="week-bar__fill" style={{ width: `${pct}%` }} />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <section className="dash-reports">
            <SampleReports />
            <p className="dash-disclaimer">
              Reports describe how you performed the asanas during practice. They do not measure pain, health or recovery.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
