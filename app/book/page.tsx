import type { Metadata } from 'next';
import BookingStep from '@/components/BookingStep';
import LeadForm from '@/components/LeadForm';
import { PHONE_DISPLAY, PHONE_TEL, bookingUrl } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'Book your 10-minute setup call | RevWise',
  description:
    'Pick a time for a 10-minute call. I set up Google review requests for your flower shop on the call.',
  alternates: { canonical: '/book' },
};

// For florists who already gave their details somewhere else (the Meta form sends them
// here). With a calendar set, they pick a time. Without one, they get the same short form
// as the homepage, so there is never an empty frame.
export default function BookPage() {
  const calendar = bookingUrl();

  return (
    <section className="book">
      <div className="wrap">
        <p className="meta">For independent flower shops</p>
        <h1>Book your 10-minute setup call</h1>
        <p className="lede">
          I set up your review requests on the call, using the order emails you already get.
          {calendar ? null : (
            <>
              {' '}
              Tell me where to reach you and I&apos;ll call you from{' '}
              <a href={`tel:${PHONE_TEL}`} className="num nowrap">
                {PHONE_DISPLAY}
              </a>
              .
            </>
          )}
        </p>
        {calendar ? (
          <BookingStep bookingUrl={calendar} />
        ) : (
          <LeadForm source="book" bookingUrl={null} />
        )}
      </div>
    </section>
  );
}
