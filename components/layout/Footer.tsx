import Link from 'next/link';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/offer';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <p>RevWise · REVWISE LLC, New York, NY</p>
        <p className="foot-links">
          <a href={`tel:${PHONE_TEL}`} className="num">
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link href="/terms-and-conditions">Terms</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </p>
      </div>
    </footer>
  );
}
