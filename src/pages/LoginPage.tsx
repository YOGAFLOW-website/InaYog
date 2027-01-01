import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ArchMotif } from '../components/ArchMotif';
import { GoogleButton } from '../components/GoogleButton';
import { GoogleUser } from '../lib/googleAuth';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export function LoginPage() {
  const { login, loginWithGoogleUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('ananya.sharma@example.com');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login(email || 'member@inayog.in');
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
          <h1 className="t-display-l auth-aside__title">Welcome back to your mat.</h1>
          <p className="auth-aside__text">
            Continue your 8-week back and neck program right where you left off. No streak pressure — pick up calmly whenever you have 20 minutes.
          </p>
        </div>

        <p className="auth-aside__privacy">
          <Lock size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>Your video never leaves your device.</span>
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-card">
          <Link to="/" className="auth-back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="auth-card__head">
            <h2 className="t-title">Log in to InaYog</h2>
            <p className="auth-card__sub">Sign in with Google or your email to continue.</p>
          </div>

          <GoogleButton label="Sign in with Google" onSuccess={handleGoogleSuccess} />

          <div className="auth-divider">
            <span>or sign in with email</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%', marginTop: 4 }}>
              Log in
            </button>
          </form>

          <p className="auth-switch">
            New to InaYog? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
