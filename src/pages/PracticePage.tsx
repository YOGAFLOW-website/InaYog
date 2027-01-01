import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, CheckCircle2, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { SplitScreenDemo } from '../components/SplitScreenDemo';
import { SampleReports } from '../components/SampleReports';
import { TODAY_SESSION } from '../data/programData';
import './PracticePage.css';

type Stage = 'camera-access' | 'practice' | 'report';

export function PracticePage() {
  const [stage, setStage] = useState<Stage>('camera-access');
  const [asanaIndex, setAsanaIndex] = useState(0);

  const currentAsana = TODAY_SESSION.asanas[asanaIndex];

  return (
    <div className="practice-shell">
      <header className="practice-header">
        <div className="container practice-header__inner">
          <Link to="/dashboard" className="practice-back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Dashboard</span>
          </Link>

          <BrandMark variant="dark" size="sm" />

          <span className="practice-privacy-badge">
            <Lock size={13} aria-hidden="true" />
            <span>On your device</span>
          </span>
        </div>
      </header>

      <main className="container practice-main">
        {stage === 'camera-access' && (
          <section className="camera-gate">
            <div className="camera-gate__icon">
              <Camera size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <div className="camera-gate__head">
              <p className="camera-gate__kicker">
                Week {TODAY_SESSION.week} · Day {TODAY_SESSION.day}
              </p>
              <h1 className="t-display-l camera-gate__title">
                Allow camera access to check your posture
              </h1>
              <p className="camera-gate__promise">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Your video never leaves your device.</span>
              </p>
            </div>

            <ul className="camera-checklist">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Place your phone or laptop about 2 metres away so your full body is in view.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Face natural light and wear comfortable clothing so your camera can see you clearly.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Stop if a pose hurts. Never push through pain.</span>
              </li>
            </ul>

            <div className="camera-gate__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => setStage('practice')}
              >
                Continue to split-screen session
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <p className="camera-gate__note">
                This opens a guided session preview without turning on your camera.
              </p>
            </div>
          </section>
        )}

        {stage === 'practice' && (
          <section className="session-stage">
            <div className="session-top">
              <div>
                <p className="session-top__kicker">
                  Asana {asanaIndex + 1} of {TODAY_SESSION.asanas.length} · Hold {currentAsana.holdSeconds}s
                </p>
                <h1 className="t-title session-top__title">
                  {currentAsana.name}{' '}
                  <span className="session-top__sanskrit" lang="hi">
                    {currentAsana.sanskrit}
                  </span>
                </h1>
              </div>

              <button
                type="button"
                className="btn btn--secondary-dark btn--sm"
                onClick={() => setStage('report')}
              >
                End session
              </button>
            </div>

            <SplitScreenDemo
              compact
              label={`Week ${TODAY_SESSION.week} · ${currentAsana.name}`}
            />

            <div className="session-controls">
              <p className="session-cue">
                <strong>Instructor cue:</strong> {currentAsana.cue}
              </p>
              <div className="session-buttons">
                <button
                  type="button"
                  className="btn btn--secondary-dark btn--sm"
                  disabled={asanaIndex === 0}
                  onClick={() => setAsanaIndex((i) => Math.max(0, i - 1))}
                >
                  Previous asana
                </button>
                {asanaIndex < TODAY_SESSION.asanas.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => setAsanaIndex((i) => i + 1)}
                  >
                    Next asana
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => setStage('report')}
                  >
                    Finish &amp; view report
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {stage === 'report' && (
          <section className="session-report">
            <div className="session-report__head">
              <div>
                <p className="camera-gate__kicker">Session complete</p>
                <h1 className="t-display-l session-report__title">
                  Here is how today’s practice went.
                </h1>
              </div>
              <Link to="/dashboard" className="btn btn--primary">
                Back to dashboard
              </Link>
            </div>

            <SampleReports />
          </section>
        )}
      </main>
    </div>
  );
}
