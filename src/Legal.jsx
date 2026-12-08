import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './index.css';
import { BOOKING_URL, PHONE, PHONE_HREF, EMAIL } from './config';

function LegalPage({ title, updated, children }) {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="/" className="logo logo-sm" aria-label="EZ Flyer Car Rentals home">
            <img className="logo-mark" src="/logo-mark.webp" alt="" width="240" height="154" />
            <span className="logo-text">
              <span className="logo-top">EZ FLYER</span>
              <span className="logo-bottom">Car Rentals</span>
            </span>
          </a>
          <div className="nav-right">
            <a className="nav-phone" href={PHONE_HREF}>{PHONE}</a>
            <a className="btn btn-gold btn-sm" href={BOOKING_URL}>Reserve</a>
          </div>
        </div>
      </header>
      <main className="legal">
        <div className="wrap legal-wrap">
          <a className="legal-back" href="/">Back to home</a>
          <h1>{title}</h1>
          {updated && <p className="legal-updated">Last updated {updated}</p>}
          <div className="legal-body">{children}</div>
        </div>
      </main>
      <footer className="foot">
        <div className="wrap foot-bottom">
          <span>&copy; {new Date().getFullYear()} EZ Flyer Car Rentals, LLC</span>
          <span>
            <a href="/terms/">Terms and Conditions</a> &middot; <a href="/privacy/">Privacy Policy</a> &middot; <a href="/sms-terms/">SMS Terms</a> &middot; <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </span>
        </div>
      </footer>
    </>
  );
}

export function mount(props) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LegalPage {...props} />
    </StrictMode>,
  );
}
