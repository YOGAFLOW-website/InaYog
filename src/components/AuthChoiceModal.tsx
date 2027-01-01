import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleButton } from './GoogleButton';
import { GoogleUser } from '../lib/googleAuth';
import './AuthChoiceModal.css';

interface AuthChoiceModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthChoiceModal({ open, onClose }: AuthChoiceModalProps) {
  const navigate = useNavigate();
  const { loginWithGoogleUser } = useAuth();

  if (!open) return null;

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  const handleGoogleSuccess = (googleUser: GoogleUser) => {
    loginWithGoogleUser(googleUser);
    onClose();
    navigate('/dashboard');
  };

  return (
    <div
      className="auth-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-choice-title"
      onClick={onClose}
    >
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="auth-modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2 id="auth-choice-title" className="t-title">
          Log in or create an account
        </h2>
        <p className="auth-modal__sub">
          Choose how you’d like to continue with InaYog.
        </p>

        <div className="auth-modal__actions">
          <button
            type="button"
            className="btn btn--primary btn--lg"
            style={{ width: '100%' }}
            onClick={() => goTo('/signup')}
          >
            Sign up (new to InaYog)
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--lg"
            style={{ width: '100%' }}
            onClick={() => goTo('/login')}
          >
            Log in (already a member)
          </button>
        </div>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <GoogleButton label="Continue with Google" onSuccess={handleGoogleSuccess} />
      </div>
    </div>
  );
}
