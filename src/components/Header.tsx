import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from './BrandMark';
import { AuthChoiceModal } from './AuthChoiceModal';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export function Header() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="InaYog home">
            <BrandMark variant="color" showByline size="md" />
          </Link>

          <nav className="site-header__nav" aria-label="Primary navigation">
            <Link to="/">Home</Link>
            <a href="/#plans">Plans</a>
            <Link to="/contact">Contact us</Link>
          </nav>

          <div className="site-header__actions">
            {user ? (
              <Link to="/dashboard" className="btn btn--primary btn--sm">
                Start practising
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => setAuthModalOpen(true)}
              >
                Log in / Sign up
              </button>
            )}
          </div>

          <button
            type="button"
            className="site-header__menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="site-header__mobile">
            <div className="container site-header__mobile-inner">
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
              <a href="/#plans" onClick={() => setOpen(false)}>Plans</a>
              <Link to="/contact" onClick={() => setOpen(false)}>Contact us</Link>
              <div className="site-header__mobile-actions">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="btn btn--primary"
                    onClick={() => setOpen(false)}
                  >
                    Start practising
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => {
                      setOpen(false);
                      setAuthModalOpen(true);
                    }}
                  >
                    Log in / Sign up
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <AuthChoiceModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
