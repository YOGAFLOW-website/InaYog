import { useEffect, useState } from 'react';
import { ArrowUp, Check, Lock, Play, Pause } from 'lucide-react';
import './SplitScreenDemo.css';

interface SplitScreenDemoProps {
  compact?: boolean;
  label?: string;
}

/**
 * Hero & practice split-screen visual.
 * Plays /assets/media/demo-split-screen.mp4 when dropped in.
 * Otherwise renders a calm, breath-paced animated silent loop showing the
 * recorded instructor (left/top) beside the user's on-device AI skeleton (right/bottom).
 */
export function SplitScreenDemo({ compact = false, label }: SplitScreenDemoProps) {
  const [videoMissing, setVideoMissing] = useState(false);
  const [phase, setPhase] = useState<'adjust' | 'aligned'>('adjust');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev === 'adjust' ? 'aligned' : 'adjust'));
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const isAligned = phase === 'aligned';

  if (!videoMissing) {
    return (
      <div className={`split-demo ${compact ? 'split-demo--compact' : ''}`}>
        <video
          src="/assets/media/demo-split-screen.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="split-demo__video"
          onError={() => setVideoMissing(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`split-demo ${compact ? 'split-demo--compact' : ''}`}
      role="region"
      aria-label="Split-screen practice preview showing an instructor beside AI posture checking"
    >
      {/* Top quiet chrome bar */}
      <div className="split-demo__bar">
        <span className="split-demo__session-name">
          {label || 'Week 3 · Day 4 — Core stability'}
        </span>
        <div className="split-demo__bar-right">
          <span className="split-demo__local-note">
            <Lock size={12} strokeWidth={2.2} aria-hidden="true" />
            On your device
          </span>
          <button
            type="button"
            className="split-demo__toggle"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play demo loop' : 'Pause demo loop'}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>

      {/* Split screen body: left/right on desktop, top/bottom on phone */}
      <div className="split-demo__grid">
        {/* Instructor half */}
        <div className="split-pane split-pane--instructor">
          <div className="split-pane__caption">
            <span className="split-pane__role">Instructor video</span>
            <span className="split-pane__meta">Recorded · Rishikesh</span>
          </div>

          <div className="split-pane__stage">
            <svg viewBox="0 0 320 260" className="pose-svg" aria-hidden="true">
              {/* Soft morning wall & sunlight plane */}
              <rect x="0" y="0" width="320" height="260" fill="#EAE0C8" />
              <polygon points="0,0 138,0 92,208 0,208" fill="#F4ECDA" />
              <rect x="0" y="208" width="320" height="52" fill="#D8CCB1" />
              {/* Yoga mat */}
              <polygon points="62,216 258,216 274,234 46,234" fill="#287A74" />
              {/* Calm seated instructor silhouette (upright spine) */}
              <g className="instructor-breath">
                {/* Head */}
                <circle cx="160" cy="76" r="19" fill="#0C3638" />
                {/* Neck & torso */}
                <path
                  d="M160 95 L160 176"
                  stroke="#0C3638"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                {/* Shoulders & relaxed arms resting on knees */}
                <path
                  d="M134 114 Q112 146 112 182"
                  stroke="#0C3638"
                  strokeWidth="18"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M186 114 Q208 146 208 182"
                  stroke="#0C3638"
                  strokeWidth="18"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Crossed legs */}
                <path
                  d="M126 196 Q160 212 194 196"
                  stroke="#0C3638"
                  strokeWidth="26"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Tangerine subtle shoulder band / prop */}
                <circle cx="160" cy="111" r="4" fill="#FF7A45" />
              </g>
            </svg>
          </div>

          <div className="split-pane__footer">
            <span className="split-pane__asana">Easy seated pose</span>
            <span className="split-pane__timer">00:18 / 00:30</span>
          </div>
        </div>

        {/* User camera + AI posture check half */}
        <div className="split-pane split-pane--user">
          <div className="split-pane__caption">
            <span className="split-pane__role">Your camera</span>
            <span className="split-pane__meta">Stand ~2 m back</span>
          </div>

          <div className="split-pane__stage">
            <svg viewBox="0 0 320 260" className="pose-svg" aria-hidden="true">
              {/* Quiet home room backdrop */}
              <rect x="0" y="0" width="320" height="260" fill="#DDE6E1" />
              <rect x="24" y="34" width="68" height="106" rx="4" fill="#EBF1ED" />
              <rect x="0" y="208" width="320" height="52" fill="#C9D4CE" />
              {/* Yoga mat */}
              <polygon points="62,216 258,216 274,234 46,234" fill="#FF7A45" opacity="0.82" />

              {/* Soft user figure (side/3-4 angle shifts from slightly rounded to straight) */}
              <g className={`user-figure ${isAligned ? 'is-aligned' : 'is-adjust'}`}>
                {/* Head */}
                <circle cx="160" cy="76" r="18" fill="rgba(12, 54, 56, 0.22)" />
                {/* Torso */}
                <path
                  d={
                    isAligned
                      ? 'M160 95 L160 176'
                      : 'M149 97 Q172 136 160 176'
                  }
                  stroke="rgba(12, 54, 56, 0.2)"
                  strokeWidth="34"
                  strokeLinecap="round"
                  fill="none"
                  className="morph-line"
                />
                {/* Crossed legs */}
                <path
                  d="M126 196 Q160 212 194 196"
                  stroke="rgba(12, 54, 56, 0.22)"
                  strokeWidth="24"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* MediaPipe-style skeleton overlay */}
              <g className="skeleton">
                {/* Guide plumb line */}
                <line
                  x1="160"
                  y1="50"
                  x2="160"
                  y2="205"
                  stroke="rgba(12, 54, 56, 0.16)"
                  strokeWidth="1.2"
                  strokeDasharray="4 5"
                />

                {/* Spine segment — highlights yellow when adjust, green when aligned */}
                <line
                  x1={isAligned ? 160 : 148}
                  y1={isAligned ? 104 : 108}
                  x2="160"
                  y2="180"
                  stroke={isAligned ? '#1B7F3A' : '#FFC531'}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  className="morph-line"
                />

                {/* Neck segment */}
                <line
                  x1={isAligned ? 160 : 144}
                  y1={isAligned ? 76 : 78}
                  x2={isAligned ? 160 : 148}
                  y2={isAligned ? 104 : 108}
                  stroke={isAligned ? '#1B7F3A' : '#FFC531'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="morph-line"
                />

                {/* Shoulders bar */}
                <line
                  x1={isAligned ? 132 : 124}
                  y1={isAligned ? 108 : 114}
                  x2={isAligned ? 188 : 176}
                  y2={isAligned ? 108 : 106}
                  stroke="#1B7F3A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="morph-line"
                />

                {/* Arms */}
                <polyline
                  points={
                    isAligned
                      ? '132,108 118,148 116,184'
                      : '124,114 114,152 116,184'
                  }
                  fill="none"
                  stroke="#0C3638"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="morph-line"
                />
                <polyline
                  points={
                    isAligned
                      ? '188,108 202,148 204,184'
                      : '176,106 196,148 204,184'
                  }
                  fill="none"
                  stroke="#0C3638"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="morph-line"
                />

                {/* Hips bar */}
                <line
                  x1="138"
                  y1="180"
                  x2="182"
                  y2="180"
                  stroke="#1B7F3A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Landmark dots */}
                <circle
                  cx={isAligned ? 160 : 144}
                  cy={isAligned ? 76 : 78}
                  r="4.5"
                  fill={isAligned ? '#1B7F3A' : '#FFC531'}
                  stroke="#FFFDF2"
                  strokeWidth="1.5"
                  className="morph-dot"
                />
                <circle
                  cx={isAligned ? 160 : 148}
                  cy={isAligned ? 104 : 108}
                  r="4.5"
                  fill={isAligned ? '#1B7F3A' : '#FFC531'}
                  stroke="#FFFDF2"
                  strokeWidth="1.5"
                  className="morph-dot"
                />
                <circle cx="160" cy="180" r="4.5" fill="#1B7F3A" stroke="#FFFDF2" strokeWidth="1.5" />
                <circle cx={isAligned ? 132 : 124} cy={isAligned ? 108 : 114} r="3.5" fill="#0C3638" stroke="#FFFDF2" strokeWidth="1.2" className="morph-dot" />
                <circle cx={isAligned ? 188 : 176} cy={isAligned ? 108 : 106} r="3.5" fill="#0C3638" stroke="#FFFDF2" strokeWidth="1.2" className="morph-dot" />
              </g>
            </svg>

            {/* Large readable correction cue — readable from 2 metres away */}
            <div className="split-demo__cue-wrap">
              {isAligned ? (
                <div className="posture-chip posture-chip--aligned split-demo__cue">
                  <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                  <span>Aligned — hold steady</span>
                </div>
              ) : (
                <div className="posture-chip posture-chip--adjust split-demo__cue">
                  <ArrowUp size={17} strokeWidth={2.6} aria-hidden="true" />
                  <span>Straighten your back</span>
                </div>
              )}
            </div>
          </div>

          <div className="split-pane__footer split-pane__footer--user">
            <span className="split-pane__asana">
              {isAligned ? 'Back looks well aligned' : 'Try straightening your back'}
            </span>
            <button
              type="button"
              className="split-pane__step-link"
              onClick={() => setPhase(isAligned ? 'adjust' : 'aligned')}
            >
              {isAligned ? 'See tip' : 'See aligned'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
