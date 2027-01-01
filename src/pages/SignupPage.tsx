import { FormEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ArchMotif } from '../components/ArchMotif';
import { GoogleButton } from '../components/GoogleButton';
import { GoogleUser } from '../lib/googleAuth';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export function SignupPage() {
  const { signup, loginWithGoogleUser } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialPlan = params.get('plan') === 'monthly' ? 'monthly' : '3-month';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [city, setCity] = useState('Gurgaon');
  const [experience, setExperience] = useState('Beginner');
  const [focusArea, setFocusArea] = useState('Lower back');
  const [sittingHours, setSittingHours] = useState('7–8 hrs');
  const [preferredTime, setPreferredTime] = useState('Morning');
  const [injuryNote, setInjuryNote] = useState('');
  const [plan, setPlan] = useState<'3-month' | 'monthly'>(initialPlan);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    signup({
      name: name || 'Member',
      email: email || 'member@inayog.in',
      city,
      plan,
      age,
      heightCm,
      weightKg,
      experience,
      focusArea,
      sittingHours,
      preferredTime,
      injuryNote,
      authProvider: 'email',
    });
    navigate('/dashboard');
  };

  const handleGoogleSuccess = (googleUser: GoogleUser) => {
    loginWithGoogleUser(googleUser);
    navigate('/dashboard');
  };

  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <ArchMotif tone="on-night" position="bottom-right" />
        <Link to="/" aria-label="InaYog home" style={{ position: 'relative', zIndex: 1 }}>
          <BrandMark variant="dark" showByline size="md" />
        </Link>

        <div className="auth-aside__content">
          <h1 className="t-display-l auth-aside__title">Give your back 8 weeks.</h1>
          <p className="auth-aside__text">
            Tell us a little about yourself and your daily routine so we can tailor your practice from day one.
          </p>
        </div>

        <p className="auth-aside__privacy">
          <Lock size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>Your video never leaves your device.</span>
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-card auth-card--wide">
          <Link to="/" className="auth-back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="auth-card__head">
            <h2 className="t-title">Create your account</h2>
            <p className="auth-card__sub">Sign up with Google or fill in your details below.</p>
          </div>

          <GoogleButton label="Sign up with Google" onSuccess={handleGoogleSuccess} />

          <div className="auth-divider">
            <span>or register with email</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <p className="form-section-title">Basic details</p>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="signup-name">Full name</label>
                <input
                  id="signup-name"
                  type="text"
                  className="input"
                  placeholder="Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="signup-city">City</label>
                <select
                  id="signup-city"
                  className="input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="Gurgaon">Gurgaon</option>
                  <option value="Noida">Noida</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Other">Other city</option>
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="signup-email">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  className="input"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div className="form-row-3">
              <div className="field">
                <label htmlFor="signup-age">Age</label>
                <input
                  id="signup-age"
                  type="number"
                  min={14}
                  max={100}
                  className="input"
                  placeholder="30"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="signup-height">Height (cm)</label>
                <input
                  id="signup-height"
                  type="number"
                  min={100}
                  max={230}
                  className="input"
                  placeholder="168"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="signup-weight">Weight (kg) <span className="field-opt">optional</span></label>
                <input
                  id="signup-weight"
                  type="number"
                  min={25}
                  max={220}
                  className="input"
                  placeholder="64"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                />
              </div>
            </div>

            <p className="form-section-title" style={{ marginTop: 8 }}>About your yoga &amp; routine</p>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="signup-exp">Yoga experience</label>
                <select
                  id="signup-exp"
                  className="input"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                >
                  <option value="Beginner">Beginner (new to yoga)</option>
                  <option value="Some experience">Some experience</option>
                  <option value="Regular practice">Regular practice</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="signup-focus">Main focus</label>
                <select
                  id="signup-focus"
                  className="input"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                >
                  <option value="Lower back">Lower back</option>
                  <option value="Upper back & shoulders">Upper back &amp; shoulders</option>
                  <option value="Neck stiffness">Neck stiffness</option>
                  <option value="Overall posture & flexibility">Overall posture &amp; flexibility</option>
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="signup-sitting">Daily sitting hours</label>
                <select
                  id="signup-sitting"
                  className="input"
                  value={sittingHours}
                  onChange={(e) => setSittingHours(e.target.value)}
                >
                  <option value="Less than 4 hrs">Less than 4 hrs</option>
                  <option value="4–6 hrs">4–6 hrs</option>
                  <option value="7–8 hrs">7–8 hrs</option>
                  <option value="More than 8 hrs">More than 8 hrs</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="signup-time">Preferred practice time</label>
                <select
                  id="signup-time"
                  className="input"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                >
                  <option value="Morning">Morning</option>
                  <option value="Afternoon break">Afternoon break</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="signup-injury">
                Any existing injury or pain? <span className="field-opt">optional</span>
              </label>
              <textarea
                id="signup-injury"
                className="input textarea"
                rows={2}
                placeholder="For example: mild stiffness in lower back, knee discomfort..."
                value={injuryNote}
                onChange={(e) => setInjuryNote(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Plan</label>
              <div className="plan-selector">
                <button
                  type="button"
                  className={`plan-option ${plan === '3-month' ? 'is-active' : ''}`}
                  onClick={() => setPlan('3-month')}
                >
                  <span className="plan-option__name">3 months</span>
                  <span className="plan-option__price">₹999 · Full 8 weeks</span>
                </button>
                <button
                  type="button"
                  className={`plan-option ${plan === 'monthly' ? 'is-active' : ''}`}
                  onClick={() => setPlan('monthly')}
                >
                  <span className="plan-option__name">Monthly</span>
                  <span className="plan-option__price">₹499 / month</span>
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%', marginTop: 6 }}>
              Start practising
            </button>
          </form>

          <p className="t-small" style={{ color: 'var(--deep-teal)' }}>
            InaYog is a yoga program, not medical treatment. Speak to a doctor first if you have an injury or severe pain.
          </p>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
