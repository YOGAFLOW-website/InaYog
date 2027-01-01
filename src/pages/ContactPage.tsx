import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArchMotif } from '../components/ArchMotif';
import './ContactPage.css';

const EMAIL = 'gaurparth32@gmail.com';
const ADDRESS =
  'Yoga Flow Private Limited, C/O Jitendra Kumar Singh, BGH-A, Site-C, Sec Zeta, I.A. Surajpur, Gautam Buddha Nagar, Noida, Uttar Pradesh 201306, India';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('InaYog 8-week program');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState<'email' | 'address' | null>(null);

  const copyText = async (text: string, which: 'email' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      window.setTimeout(() => setCopied(null), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMailto = () => {
    const subject = encodeURIComponent(`[InaYog] ${topic} — ${name || 'Question'}`);
    const body = encodeURIComponent(
      `Hi Parth and Aditya,\n\n${message}\n\n— ${name}\nReply to: ${email}`
    );
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = buildMailto();
  };

  return (
    <div className="page-shell">
      <Header />

      <main>
        {/* Hero */}
        <section className="contact-hero">
          <ArchMotif tone="on-cream" position="bottom-right" />
          <div className="container contact-hero__inner">
            <Link to="/" className="contact-back">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to home</span>
            </Link>

            <p className="section-kicker" style={{ marginTop: 20 }}>Contact Yoga Flow</p>
            <h1 className="t-display-xl contact-title">Talk to the people behind InaYog.</h1>
            <p className="t-lead contact-sub">
              Questions about the 8-week program, posture feedback, or working with us and Vags Club? Reach co-founders Parth Gaur and Aditya Singh directly.
            </p>

            <div className="contact-quick-actions">
              <a href={`mailto:${EMAIL}`} className="btn btn--primary">
                <Mail size={16} aria-hidden="true" />
                <span>Email us</span>
              </a>
              <a
                href="https://instagram.com/Yogaflow_co"
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <Instagram size={16} aria-hidden="true" />
                <span>@Yogaflow_co</span>
              </a>
              <a href="#message-form" className="btn btn--ghost">
                Send a note
              </a>
            </div>
          </div>
        </section>

        {/* Main contact grid */}
        <section className="contact-body">
          <div className="container contact-grid">
            {/* Left column: direct channels + founders */}
            <div className="contact-info">
              <article className="contact-card">
                <div className="contact-card__icon">
                  <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="contact-card__content">
                  <div className="contact-card__row">
                    <h2 className="contact-card__label">Email</h2>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyText(EMAIL, 'email')}
                    >
                      {copied === 'email' ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a href={`mailto:${EMAIL}`} className="contact-card__value">
                    {EMAIL}
                  </a>
                  <p className="contact-card__hint">Best for program help, feedback, and partnerships.</p>
                </div>
              </article>

              <article className="contact-card">
                <div className="contact-card__icon">
                  <Instagram size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="contact-card__content">
                  <h2 className="contact-card__label">Instagram</h2>
                  <a
                    href="https://instagram.com/Yogaflow_co"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card__value contact-card__value--ext"
                  >
                    <span>@Yogaflow_co</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <p className="contact-card__hint">Updates from Yoga Flow &amp; InaYog — DMs are open.</p>
                </div>
              </article>

              <article className="contact-card">
                <div className="contact-card__icon">
                  <MessageCircle size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="contact-card__content">
                  <h2 className="contact-card__label">WhatsApp</h2>
                  <a
                    href="https://www.yogaflow.in/contact"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card__value contact-card__value--ext"
                  >
                    <span>Chat with the team</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <p className="contact-card__hint">Quick questions about starting your 8 weeks.</p>
                </div>
              </article>

              <article className="contact-card">
                <div className="contact-card__icon">
                  <MapPin size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="contact-card__content">
                  <div className="contact-card__row">
                    <h2 className="contact-card__label">Registered office</h2>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyText(ADDRESS, 'address')}
                    >
                      {copied === 'address' ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="contact-card__address">
                    Yoga Flow Private Limited<br />
                    C/O Jitendra Kumar Singh, BGH-A, Site-C, Sec Zeta,<br />
                    I.A. Surajpur, Gautam Buddha Nagar,<br />
                    Noida, Uttar Pradesh 201306, India
                  </p>
                </div>
              </article>

              <div className="contact-founders">
                <p className="contact-founders__label">Meet the founders</p>
                <p className="contact-founders__names">Parth Gaur &amp; Aditya Singh</p>
                <p className="contact-founders__bio">
                  Building InaYog to bring authentic Rishikesh yoga (with partner Vags Club) into busy workdays — calm, practical, and easy to follow at home.
                </p>
              </div>
            </div>

            {/* Right column: inquiry form */}
            <div id="message-form" className="contact-form-card">
              {submitted ? (
                <div className="contact-success">
                  <CheckCircle2 size={34} strokeWidth={1.8} className="contact-success__icon" aria-hidden="true" />
                  <h2 className="t-title">Ready to send in your email app</h2>
                  <p className="t-body" style={{ color: 'var(--deep-teal)' }}>
                    Thank you, {name || 'there'}. If your email app didn’t open automatically, use the button below or write to{' '}
                    <a
                      href={`mailto:${EMAIL}`}
                      style={{ color: 'var(--tangerine-deep)', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      {EMAIL}
                    </a>
                    .
                  </p>
                  <div className="contact-success__actions">
                    <a href={buildMailto()} className="btn btn--primary">
                      Open in email app
                    </a>
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                    >
                      Write another note
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="contact-form-head">
                    <h2 className="t-title">Send us a note</h2>
                    <p className="t-small" style={{ color: 'var(--deep-teal)' }}>
                      Fill this out and we will open your email app addressed to Parth &amp; Aditya with everything ready.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-row-2">
                      <div className="field">
                        <label htmlFor="contact-name">Your name</label>
                        <input
                          id="contact-name"
                          type="text"
                          className="input"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="contact-email">Your email</label>
                        <input
                          id="contact-email"
                          type="email"
                          className="input"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-topic">Topic</label>
                      <select
                        id="contact-topic"
                        className="input"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      >
                        <option value="InaYog 8-week program">InaYog 8-week program</option>
                        <option value="Practice & posture feedback">Practice &amp; posture feedback</option>
                        <option value="Partnerships / Vags Club">Partnerships / Vags Club</option>
                        <option value="Plans & billing">Plans &amp; billing</option>
                        <option value="General question">General question</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-message">Message</label>
                      <textarea
                        id="contact-message"
                        className="input textarea"
                        rows={5}
                        placeholder="Tell us how we can help..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%' }}>
                      Send message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Quiet helpful strip */}
        <section className="contact-help-strip">
          <div className="container contact-help-inner">
            <div>
              <h2 className="t-title">Looking for quick answers?</h2>
              <p className="t-small" style={{ color: 'var(--deep-teal)', marginTop: 4 }}>
                Most questions about privacy, equipment, and plans are answered on the home page.
              </p>
            </div>
            <div className="contact-help-actions">
              <a href="/#questions" className="btn btn--secondary">
                Read FAQ
              </a>
              <a href="/#plans" className="btn btn--primary">
                View plans
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
