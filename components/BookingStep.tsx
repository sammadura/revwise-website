import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/offer';

// What a florist sees once their details are in (or straight away on /book when a calendar
// is set). With no calendar address there is no frame at all, only the plain confirmation.
export default function BookingStep({
  bookingUrl,
  confirmed = false,
}: {
  bookingUrl: string | null;
  confirmed?: boolean;
}) {
  const phone = (
    <a href={`tel:${PHONE_TEL}`} className="num nowrap">
      {PHONE_DISPLAY}
    </a>
  );

  if (!bookingUrl) {
    return (
      <div className="booking">
        <p className="booking-title">Got it. I&apos;ll call you from {phone}.</p>
      </div>
    );
  }

  return (
    <div className="booking">
      {confirmed && <p className="booking-title">Got it. Pick a time for your 10-minute setup call.</p>}
      <iframe
        className="booking-frame"
        src={bookingUrl}
        title="Pick a time for a 10-minute setup call"
        loading="lazy"
      />
      <p className="booking-note">Or I&apos;ll call you from {phone}.</p>
      <p className="booking-alt">
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Open the calendar in a new tab
        </a>
      </p>
    </div>
  );
}
