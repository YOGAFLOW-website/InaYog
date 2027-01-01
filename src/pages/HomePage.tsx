import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Lock, ShieldCheck, Smartphone, EyeOff, FileCheck2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArchMotif } from '../components/ArchMotif';
import { SplitScreenDemo } from '../components/SplitScreenDemo';
import { SampleReports } from '../components/SampleReports';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { FAQ_ITEMS } from '../data/programData';
import './HomePage.css';

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="page-shell">
      <Header />

      <main>
        {/* 1. HERO — Back & neck pain first, AI posture check second, privacy right under CTA */}
        <section id="top" className="band band--soft hero-band">
          <ArchMotif tone="on-soft" position="bottom-right" />
          <div className="container hero-layout">
            <div className="hero-copy reveal">
              <p className="hero-eyebrow">An 8-week program by Yoga Flow</p>
              <h1 className="t-display-xl hero-title">
                Yoga for desk-job backs. With AI that checks your form.
              </h1>
              <p className="t-lead hero-subtext">
                An 8-week program for back and neck pain. Follow the video while AI checks your posture.
              </p>

              <div className="hero-cta-group">
                <div className="hero-cta-row">
                  <Link to="/signup" className="btn btn--primary btn--lg">
                    Start the program
                  </Link>
                  <Link to="/login" className="btn btn--secondary btn--lg">
                    Log in
                  </Link>
                </div>
                <p className="hero-privacy-line">
                  <Lock size={14} strokeWidth={2.1} aria-hidden="true" />
                  <span>Your video never leaves your device.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section className="band band--cream">
          <div className="container problem-layout">
            <div className="problem-copy">
              <p className="section-kicker">The daily routine</p>
              <h2 className="t-display-l">
                Eight hours at a desk. Your back and neck feel it.
              </h2>
              <p className="t-lead problem-text">
                Long sitting, stress and no time for fitness add up. InaYog is built for that routine — calm sessions you can finish at home between two calls.
              </p>
              <dl className="problem-list">
                <div>
                  <dt>Built for the workday</dt>
                  <dd>56 guided daily sessions that start gently and grow week by week.</dd>
                </div>
                <div>
                  <dt>Made for your living room</dt>
                  <dd>No gym commute. Just your mat, a device with a camera, and 20 minutes.</dd>
                </div>
              </dl>
            </div>

            <div className="problem-media">
              <MediaPlaceholder
                src="/assets/media/desk-worker.jpg"
                alt="Working professional sitting at a desk with a rounded back and forward neck"
                label="Everyday desk posture"
                hint="Long hours at a screen"
                aspectRatio="4 / 3"
                tone="mint"
              >
                {/* Minimal editorial line drawing of rounded desk posture */}
                <svg width="160" height="110" viewBox="0 0 160 110" fill="none" aria-hidden="true">
                  <line x1="16" y1="92" x2="144" y2="92" stroke="#0C3638" strokeOpacity="0.22" strokeWidth="1.5" />
                  <rect x="82" y="54" width="44" height="28" rx="3" stroke="#0C3638" strokeOpacity="0.45" strokeWidth="1.6" />
                  <line x1="74" y1="82" x2="134" y2="82" stroke="#0C3638" strokeOpacity="0.45" strokeWidth="1.6" />
                  <circle cx="58" cy="30" r="10" stroke="#0C3638" strokeWidth="1.8" />
                  <path d="M48 44 Q42 64 56 80" stroke="#0C3638" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M52 50 L74 62 L84 74" stroke="#0C3638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="36" y1="54" x2="36" y2="92" stroke="#0C3638" strokeOpacity="0.35" strokeWidth="1.6" />
                  <line x1="36" y1="74" x2="62" y2="74" stroke="#0C3638" strokeOpacity="0.35" strokeWidth="1.6" />
                  <circle cx="58" cy="30" r="2.2" fill="#FF7A45" />
                </svg>
              </MediaPlaceholder>
            </div>
          </div>
        </section>

        {/* 3. HOW IT WORKS */}
        <section id="how-it-works" className="band band--soft">
          <div className="container">
            <div className="section-head">
              <p className="section-kicker">How it works</p>
              <h2 className="t-display-l">Follow. Correct. See your progress.</h2>
              <p className="t-lead section-intro">
                A regular video plays the same whether you are aligned or not. InaYog checks your posture while you practise.
              </p>
            </div>

            <ol className="steps-grid">
              <li className="step-item">
                <span className="step-num">01</span>
                <h3 className="t-title">Follow the video</h3>
                <p className="t-body">
                  Practise with a recorded session led by a certified yoga instructor. Each pose shows how to enter, hold and come out.
                </p>
              </li>

              <li className="step-item">
                <span className="step-num">02</span>
                <h3 className="t-title">Get corrected</h3>
                <p className="t-body">
                  AI checks your posture through your camera and shows one clear adjustment at a time — large enough to read from 2 metres away.
                </p>
              </li>

              <li className="step-item">
                <span className="step-num">03</span>
                <h3 className="t-title">See your report</h3>
                <p className="t-body">
                  Get a report after the session and track how your holds and alignment change across all 8 weeks.
                </p>
              </li>
            </ol>

            {/* Quiet explanation of the two posture colours */}
            <div className="signal-strip">
              <p className="signal-strip__title">What the colours mean</p>
              <div className="signal-strip__items">
                <div className="signal-item">
                  <span className="posture-chip posture-chip--aligned">Aligned</span>
                  <span>Your posture looks well aligned.</span>
                </div>
                <div className="signal-item">
                  <span className="posture-chip posture-chip--adjust">Adjust</span>
                  <span>A gentle tip to adjust — never a warning.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. YOUR PROGRESS */}
        <section id="progress" className="band band--mint-pale">
          <div className="container">
            <div className="section-head">
              <p className="section-kicker">Your progress</p>
              <h2 className="t-display-l">
                See how your practice changes over 8 weeks.
              </h2>
              <p className="t-lead section-intro">
                After every session you see which asanas went well and what to adjust next. Examples below are marked Sample report.
              </p>
            </div>

            <SampleReports />
          </div>
        </section>

        {/* DEMO — Split-screen practice preview moved after slide 4 */}
        <section id="demo" className="band band--soft demo-band">
          <div className="container">
            <div className="section-head">
              <p className="section-kicker">Demo</p>
              <h2 className="t-display-l">See the split screen in action.</h2>
              <p className="t-lead section-intro">
                Instructor video on the left, your camera with posture checking on the right — stacked top and bottom on phones.
              </p>
            </div>

            <div className="demo-stage">
              <SplitScreenDemo />
            </div>
          </div>
        </section>

        {/* 5. YOUR PRIVACY — Calm, plain, night teal band */}
        <section id="privacy" className="band band--night">
          <ArchMotif tone="on-night" position="bottom-left" />
          <div className="container privacy-layout">
            <div className="privacy-head">
              <div className="privacy-icon">
                <ShieldCheck size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h2 className="t-display-l privacy-title">
                Your video never leaves your device.
              </h2>
              <p className="t-lead privacy-lead">
                You practise at home in front of a camera. Here is exactly what stays on your phone or laptop and what InaYog saves.
              </p>
            </div>

            <div className="privacy-pillars">
              <div className="privacy-pillar">
                <Smartphone size={20} strokeWidth={1.8} className="privacy-pillar__icon" aria-hidden="true" />
                <h3>Checked on your device</h3>
                <p>The AI checks your posture on your own phone or laptop.</p>
              </div>
              <div className="privacy-pillar">
                <EyeOff size={20} strokeWidth={1.8} className="privacy-pillar__icon" aria-hidden="true" />
                <h3>Never uploaded</h3>
                <p>Your camera video is not sent to us or stored by us.</p>
              </div>
              <div className="privacy-pillar">
                <FileCheck2 size={20} strokeWidth={1.8} className="privacy-pillar__icon" aria-hidden="true" />
                <h3>Only results are saved</h3>
                <p>We save your practice results to build your reports and progress view.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. ROOTED IN RISHIKESH */}
        <section className="band band--soft">
          <div className="container rishikesh-layout">
            <div className="rishikesh-copy">
              <p className="section-kicker">Where the yoga comes from</p>
              <h2 className="t-display-l">Authentic yoga from Rishikesh.</h2>
              <p className="t-lead rishikesh-text">
                Learn from certified yoga instructors, with our Rishikesh partner, Vags Club. The AI supports their teaching — it does not replace it.
              </p>
              <p className="t-hindi rishikesh-hindi" lang="hi">
                आराम से बैठिए। साँस लें, और कंधों को ढीला छोड़ दें।
              </p>
              <p className="t-small rishikesh-note">
                38 everyday poses, filmed from multiple angles so every step is easy to follow.
              </p>
            </div>

            <div className="rishikesh-photos">
              <MediaPlaceholder
                src="/assets/media/instructor-rishikesh-1.jpg"
                alt="Certified yoga instructor demonstrating posture during recording session in Rishikesh"
                label="Certified instructor"
                hint="Rishikesh"
                aspectRatio="4 / 5"
                tone="cream"
              />
              <MediaPlaceholder
                src="/assets/media/instructor-rishikesh-2.jpg"
                alt="Recording studio setup for the InaYog 8-week back and neck program"
                label="Guided sessions"
                hint="With Vags Club"
                aspectRatio="4 / 5"
                tone="mint"
              />
            </div>
          </div>
        </section>

        {/* 7. PLANS */}
        <section id="plans" className="band band--cream">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="section-kicker">Plans</p>
              <h2 className="t-display-l">One program. Two simple ways to join.</h2>
              <p className="t-lead section-intro">
                Choose the 3-month plan to complete all 8 weeks with time left to repeat sessions.
              </p>
            </div>

            <div className="plans-grid">
              {/* Highlighted 3-month plan */}
              <article className="plan-card plan-card--featured">
                <div className="plan-card__top">
                  <span className="plan-tag">Covers the full 8-week program</span>
                  <h3 className="t-title">3 months</h3>
                  <div className="plan-price">
                    <span className="plan-price__amount">₹999</span>
                    <span className="plan-price__period">total</span>
                  </div>
                  <p className="plan-card__sub">
                    Two monthly payments cost ₹998 — the third month is ₹1 more.
                  </p>
                </div>

                <ul className="plan-list">
                  <li>All 56 daily sessions across 8 weeks</li>
                  <li>Real-time, on-device AI posture check</li>
                  <li>After-session reports &amp; 8-week progress view</li>
                  <li>Extra month to repeat sessions at your pace</li>
                </ul>

                <Link to="/signup?plan=3-month" className="btn btn--primary plan-btn">
                  Start the program
                </Link>
              </article>

              {/* Secondary monthly plan */}
              <article className="plan-card">
                <div className="plan-card__top">
                  <span className="plan-tag plan-tag--quiet">Try InaYog first</span>
                  <h3 className="t-title">Monthly</h3>
                  <div className="plan-price">
                    <span className="plan-price__amount">₹499</span>
                    <span className="plan-price__period">per month</span>
                  </div>
                  <p className="plan-card__sub">
                    Start with the first weeks and continue whenever you are ready.
                  </p>
                </div>

                <ul className="plan-list">
                  <li>Access to daily guided sessions</li>
                  <li>Real-time, on-device AI posture check</li>
                  <li>After-session reports while active</li>
                  <li>Switch to 3 months anytime</li>
                </ul>

                <Link to="/signup?plan=monthly" className="btn btn--secondary plan-btn">
                  Start the program
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* 8. QUESTIONS */}
        <section id="questions" className="band band--soft">
          <div className="container faq-layout">
            <div className="faq-head">
              <p className="section-kicker">Questions</p>
              <h2 className="t-display-l">Straight answers before you start.</h2>
              <p className="t-body faq-note">
                If you have an injury or lasting pain, speak to a doctor before starting InaYog.
              </p>
            </div>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={19} strokeWidth={2} className="faq-chevron" aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. FINAL CALL */}
        <section className="band band--deep-teal final-cta-band">
          <ArchMotif tone="on-deep-teal" position="bottom-center" />
          <div className="container final-cta-inner">
            <h2 className="t-display-xl final-cta-title">Give your back 8 weeks.</h2>
            <p className="t-lead final-cta-sub">
              You sit for eight hours. Now sit for you.
            </p>
            <Link to="/signup" className="btn btn--primary btn--lg">
              Start the program
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
