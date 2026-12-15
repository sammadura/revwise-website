import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/offer';

// One row at every width: the name, three places on the page, the phone number and the
// booking button. Narrower screens drop the three links, and a phone-sized screen shows the
// number as a tap-to-call square, so the bar never wraps.
export default function Header() {
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="mark" href="/" aria-label="RevWise home">
          <svg
            className="mark-glyph"
            viewBox="0 0 100 83"
            width="24"
            height="20"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="currentColor"
              d="M0 0H73C92 0 100 9 100 21.5C100 38.5 88 49 72.1 51.9L89.2 83H56.8L40.5 51.9C36.5 44 31 39.2 20.5 37.8H60.5C68.5 37.8 71.2 32.5 71.2 25C71.2 19 67.8 16.8 60.5 15.2L0 0Z"
            />
          </svg>
          <span>RevWise</span>
        </Link>
        <nav className="site-nav" aria-label="On this page">
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#results">Results</Link>
          <Link href="/#pricing">Pricing</Link>
        </nav>
        <div className="top-actions">
          <a href={`tel:${PHONE_TEL}`} className="nav-phone" aria-label={`Call or text ${PHONE_DISPLAY}`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
            <span className="num">{PHONE_DISPLAY}</span>
          </a>
          <Link className="btn btn-sm" href="/book">
            Book 10-min setup
          </Link>
        </div>
      </div>
    </header>
  );
}
