'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import BookingStep from '@/components/BookingStep';
import { ORDER_SYSTEMS, ORDER_SYSTEM_OTHER, PHONE_DISPLAY, PHONE_TEL } from '@/lib/offer';

type Status = 'idle' | 'sending' | 'done' | 'failed';
type FieldErrors = Partial<Record<'name' | 'shop' | 'phone' | 'orderSystem', string>>;

// The four-field form. It posts to /api/lead and only moves on to the booking step once
// the server says the lead was handed over. Nothing typed here is ever put in an address.
export default function LeadForm({
  source,
  bookingUrl,
}: {
  source: 'home' | 'book';
  bookingUrl: string | null;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== 'done' || !doneRef.current) return;
    // Bring the next step into view and hand it the keyboard focus.
    doneRef.current.scrollIntoView({ block: 'start' });
    doneRef.current.focus({ preventScroll: true });
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    setErrors({});

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          shop: data.get('shop'),
          phone: data.get('phone'),
          orderSystem: data.get('orderSystem'),
          rw_extra: data.get('rw_extra'),
          source,
        }),
      });
      const result: { ok?: boolean; error?: string; fields?: FieldErrors } = await response
        .json()
        .catch(() => ({}));

      if (response.ok && result.ok === true) {
        if (typeof window !== 'undefined' && window.fbq) window.fbq('track', 'Lead');
        setStatus('done');
        return;
      }
      if (result.error === 'validation' && result.fields) {
        setErrors(result.fields);
        setStatus('idle');
        return;
      }
      setStatus('failed');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="lead-done">
        <BookingStep bookingUrl={bookingUrl} confirmed />
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Your name</span>
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={80}
          aria-invalid={errors.name ? true : undefined}
        />
        {errors.name && <em className="field-error">{errors.name}</em>}
      </label>

      <label className="field">
        <span>Shop name</span>
        <input
          name="shop"
          type="text"
          autoComplete="organization"
          required
          maxLength={120}
          aria-invalid={errors.shop ? true : undefined}
        />
        {errors.shop && <em className="field-error">{errors.shop}</em>}
      </label>

      <label className="field">
        <span>Cell phone</span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={30}
          aria-invalid={errors.phone ? true : undefined}
        />
        {errors.phone && <em className="field-error">{errors.phone}</em>}
      </label>

      <label className="field">
        <span>Order system</span>
        <select name="orderSystem" required defaultValue="" aria-invalid={errors.orderSystem ? true : undefined}>
          <option value="" disabled>
            Pick one
          </option>
          {ORDER_SYSTEMS.map((system) => (
            <option key={system.id} value={system.id}>
              {system.label}
            </option>
          ))}
          <option value={ORDER_SYSTEM_OTHER.id}>{ORDER_SYSTEM_OTHER.label}</option>
        </select>
        {errors.orderSystem && <em className="field-error">{errors.orderSystem}</em>}
      </label>

      {/* Not for people. Left empty by anyone filling the form in by hand. */}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="rw_extra" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="btn btn-lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Get set up in 10 minutes'}
      </button>

      {status === 'failed' && (
        <p className="form-error" role="alert">
          That didn&apos;t go through. Call or text me at <a href={`tel:${PHONE_TEL}`} className="num">{PHONE_DISPLAY}</a> and
          I&apos;ll set you up.
        </p>
      )}

      <noscript>
        <p className="form-error">
          This form needs JavaScript. Call or text me at {PHONE_DISPLAY} and I&apos;ll set you up.
        </p>
      </noscript>

      <p className="consent">
        By sending this, you agree to get calls and texts from me, Sam Madura at RevWise, about setting up your
        shop. Message and data rates may apply. Reply STOP to opt out.{' '}
        <Link href="/terms-and-conditions">Terms</Link> and <Link href="/privacy-policy">Privacy</Link>.
      </p>
    </form>
  );
}
