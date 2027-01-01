import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import './Footer.css';

export function Footer() {
  return (
    <footer id="contact" className="site-footer" style={{ scrollMarginTop: 76 }}>
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <BrandMark variant="dark" showByline size="md" />
            <p className="site-footer__desc">
              An 8-week online yoga program for desk-related back and neck pain, with on-device posture checking.
            </p>
            <p className="site-footer__legal-name">
              InaYog by Yoga Flow Private Limited
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Program</h3>
            <ul>
              <li><a href="#how-it-works">How it works</a></li>
              <li><a href="#progress">Your progress</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#plans">Plans</a></li>
              <li><a href="#questions">Questions</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Account</h3>
            <ul>
              <li><Link to="/login">Log in</Link></li>
              <li><Link to="/signup">Start the program</Link></li>
              <li><Link to="/dashboard">User dashboard</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contact &amp; legal</h3>
            <ul>
              <li><Link to="/contact">Contact us</Link></li>
              <li><a href="mailto:gaurparth32@gmail.com">gaurparth32@gmail.com</a></li>
              <li><a href="https://instagram.com/Yogaflow_co" target="_blank" rel="noreferrer">@Yogaflow_co</a></li>
              <li><a href="/#privacy">Privacy policy</a></li>
              <li><a href="#terms" onClick={(e) => e.preventDefault()}>Terms</a></li>
              <li><a href="#refund" onClick={(e) => e.preventDefault()}>Refund policy</a></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Yoga Flow Private Limited. All rights reserved.</p>
          <p>InaYog is a yoga program, not medical treatment.</p>
        </div>
      </div>
    </footer>
  );
}
