import { ArrowUp, Check } from 'lucide-react';
import {
  SAMPLE_AFTER_SESSION_REPORT,
  SAMPLE_WEEKLY_PROGRESS,
} from '../data/programData';
import './SampleReports.css';

interface SampleReportsProps {
  compact?: boolean;
}

export function SampleReports({ compact = false }: SampleReportsProps) {
  return (
    <div className={`reports-grid ${compact ? 'reports-grid--compact' : ''}`}>
      {/* After-session report */}
      <article className="report-card">
        <div className="report-card__head">
          <div>
            <p className="report-card__kicker">After-session report</p>
            <h3 className="report-card__title">Week 3 · Day 4 — Core stability</h3>
          </div>
          <span className="sample-tag">Sample report</span>
        </div>

        <p className="report-card__desc">
          Describes how you held each asana during practice — not pain or medical progress.
        </p>

        <ul className="report-list">
          {SAMPLE_AFTER_SESSION_REPORT.map((entry) => (
            <li key={entry.asana} className="report-row">
              <div className="report-row__main">
                <span className="report-row__name">{entry.asana}</span>
                <span className="report-row__note">{entry.note}</span>
              </div>
              <div className="report-row__right">
                <span className="report-row__pct">{entry.alignedShare}%</span>
                <span
                  className={`posture-chip ${
                    entry.status === 'aligned'
                      ? 'posture-chip--aligned'
                      : 'posture-chip--adjust'
                  }`}
                >
                  {entry.status === 'aligned' ? (
                    <>
                      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                      Aligned
                    </>
                  ) : (
                    <>
                      <ArrowUp size={13} strokeWidth={2.5} aria-hidden="true" />
                      Adjust
                    </>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </article>

      {/* Week 1 to Week 8 progress view */}
      <article className="report-card report-card--cream">
        <div className="report-card__head">
          <div>
            <p className="report-card__kicker">8-week progress</p>
            <h3 className="report-card__title">Time spent well aligned</h3>
          </div>
          <span className="sample-tag">Sample report</span>
        </div>

        <p className="report-card__desc">
          Holds grow steadily week by week. No streak pressure — just your practice over time.
        </p>

        <div className="progress-chart" role="img" aria-label="Sample 8-week progress from 54% in week 1 to 89% in week 8">
          <div className="progress-bars">
            {SAMPLE_WEEKLY_PROGRESS.map((item, idx) => (
              <div key={item.label} className="progress-col">
                <span className="progress-col__val">{item.alignedPct}%</span>
                <div className="progress-col__track">
                  <div
                    className={`progress-col__fill ${idx === 7 ? 'is-final' : ''}`}
                    style={{ height: `${item.alignedPct}%` }}
                  />
                </div>
                <span className="progress-col__label">{item.label}</span>
                <span className="progress-col__hold">{item.holdSec}s</span>
              </div>
            ))}
          </div>
        </div>

        <div className="report-summary">
          <div>
            <span className="report-summary__num">16s → 50s</span>
            <span className="report-summary__label">Average hold length</span>
          </div>
          <div>
            <span className="report-summary__num">56</span>
            <span className="report-summary__label">Guided daily sessions</span>
          </div>
        </div>
      </article>
    </div>
  );
}
