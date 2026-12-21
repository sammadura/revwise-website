'use client';

import { FormEvent, useState } from 'react';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/offer';

export interface VerifyPrefill {
  shopName?: string;
  legalBusinessName?: string;
  website?: string;
  ownerName?: string;
  email?: string;
  phone?: string;
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  areaCode?: string;
}

export interface VerifyInitialData {
  status: 'ready' | 'submitted' | 'expired' | 'invalid' | 'unavailable';
  shopName?: string;
  areaCode?: string;
  track?: 'business' | 'sole_proprietor';
  submittedAt?: string;
  prefill?: VerifyPrefill;
}

type BusinessType = 'llc' | 'corporation' | 'partnership' | 'sole_proprietor';

const BUSINESS_TYPE_OPTIONS: { id: BusinessType; label: string }[] = [
  { id: 'llc', label: 'LLC' },
  { id: 'corporation', label: 'Corporation (Inc / S-Corp)' },
  { id: 'partnership', label: 'Partnership' },
  { id: 'sole_proprietor', label: 'Sole Proprietor (no LLC and no EIN)' },
];

function formatEinInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 9);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}-${digits.slice(2)}`;
}

function hasFullAddress(p: VerifyPrefill): boolean {
  return Boolean(p.street && p.city && p.state && p.postalCode);
}

function hasFullContact(p: VerifyPrefill): boolean {
  return Boolean(p.ownerName && p.email && p.phone && p.website);
}

export default function VerifyForm({
  token,
  initial,
}: {
  token: string;
  initial: VerifyInitialData;
}) {
  const prefill = initial.prefill || {};
  const prefilledAddressOk = hasFullAddress(prefill);
  const prefilledContactOk = hasFullContact(prefill);

  const [status, setStatus] = useState(initial.status);
  const [submittedTrack, setSubmittedTrack] = useState<'business' | 'sole_proprietor'>(
    initial.track || 'business',
  );
  const [areaCode, setAreaCode] = useState(initial.areaCode || prefill.areaCode || '');

  const [legalBusinessName, setLegalBusinessName] = useState(
    prefill.legalBusinessName || prefill.shopName || initial.shopName || '',
  );
  const [businessType, setBusinessType] = useState<BusinessType>('llc');
  const [ein, setEin] = useState('');
  const [showEin, setShowEin] = useState(false);

  const [sameAddress, setSameAddress] = useState(prefilledAddressOk);
  const [street, setStreet] = useState(prefill.street || '');
  const [city, setCity] = useState(prefill.city || '');
  const [stateCode, setStateCode] = useState(prefill.state || '');
  const [postalCode, setPostalCode] = useState(prefill.postalCode || '');

  const [editingDetails, setEditingDetails] = useState(!prefilledContactOk);
  const [ownerName, setOwnerName] = useState(prefill.ownerName || '');
  const [email, setEmail] = useState(prefill.email || '');
  const [phone, setPhone] = useState(prefill.phone || '');
  const [website, setWebsite] = useState(prefill.website || '');

  const [fields, setFields] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const shopName = initial.shopName || prefill.shopName || 'your shop';
  const isSoleProp = businessType === 'sole_proprietor';
  const formattedPrefillAddress = prefilledAddressOk
    ? `${prefill.street}, ${prefill.city}, ${prefill.state} ${prefill.postalCode}`
    : '';

  if (status === 'submitted') {
    return (
      <div className="lead-done verify-done" role="status">
        <p className="verify-status">
          <span className="verify-dot" aria-hidden="true" />
          Details received
        </p>
        <h2>All set - we have your shop&apos;s details</h2>
        <p className="lede">
          We are registering {shopName} with the phone carriers now. Approval usually takes 3 to 7
          business days.
          {submittedTrack === 'sole_proprietor'
            ? ' Watch for a quick confirmation text from Twilio on your cell and reply YES so they can finish verifying your number.'
            : ` Nothing else is needed from you. I will let you know as soon as your local${areaCode ? ` ${areaCode}` : ''} number is live.`}
        </p>
        <p className="note">
          Questions? Call or text Sam at{' '}
          <a href={`tel:${PHONE_TEL}`} className="num nowrap">
            {PHONE_DISPLAY}
          </a>{' '}
          or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    );
  }

  if (status === 'expired' || status === 'invalid' || status === 'unavailable') {
    const heading =
      status === 'unavailable'
        ? 'Verification is temporarily unavailable'
        : 'This verification link has expired';
    const copy =
      status === 'unavailable'
        ? 'Could not load your shop details right now. Refresh in a moment, or call or text Sam and we can finish it in 60 seconds.'
        : 'Verification links expire after use or after 14 days to keep your info safe. Call or text Sam for a fresh link - or just read it over the phone.';

    return (
      <div className="lead-done">
        <h2>{heading}</h2>
        <p className="lede">{copy}</p>
        <p className="note">
          Call or text Sam at{' '}
          <a href={`tel:${PHONE_TEL}`} className="num nowrap">
            {PHONE_DISPLAY}
          </a>{' '}
          or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    );
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError('');
    setFields({});

    const nextFields: Record<string, string> = {};
    if (legalBusinessName.trim().length < 2) {
      nextFields.legalBusinessName = 'Enter your legal business name as shown on your tax paperwork.';
    }
    if (!isSoleProp && ein.replace(/\D/g, '').length !== 9) {
      nextFields.ein = 'Enter a valid 9-digit EIN (for example, 12-3456789).';
    }
    if (ownerName.trim().length < 2) nextFields.ownerName = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextFields.email = 'Enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 10) nextFields.phone = 'Enter a 10-digit US phone number.';
    if (!isSoleProp && website.trim().length < 4) nextFields.website = 'Enter your shop website.';
    if (street.trim().length < 3) nextFields.street = 'Enter your street address.';
    if (city.trim().length < 2) nextFields.city = 'Enter your city.';
    if (stateCode.trim().length !== 2) nextFields.state = 'Enter a 2-letter state code.';
    if (!/^\d{5}/.test(postalCode.trim())) nextFields.postalCode = 'Enter a 5-digit ZIP code.';

    if (Object.keys(nextFields).length > 0) {
      setFields(nextFields);
      if (nextFields.ownerName || nextFields.email || nextFields.phone || nextFields.website) {
        setEditingDetails(true);
      }
      if (nextFields.street || nextFields.city || nextFields.state || nextFields.postalCode) {
        setSameAddress(false);
      }
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`/api/verify/${encodeURIComponent(token)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          legalBusinessName: legalBusinessName.trim(),
          businessType,
          ein: isSoleProp ? '' : ein.trim(),
          ownerName: ownerName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          website: website.trim(),
          street: street.trim(),
          city: city.trim(),
          state: stateCode.trim().toUpperCase(),
          postalCode: postalCode.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.details?.fields && typeof data.details.fields === 'object') {
          const serverFields = data.details.fields as Record<string, string>;
          setFields(serverFields);
          if (serverFields.ownerName || serverFields.email || serverFields.phone || serverFields.website) {
            setEditingDetails(true);
          }
          if (serverFields.street || serverFields.city || serverFields.state || serverFields.postalCode) {
            setSameAddress(false);
          }
        }
        setFormError(
          typeof data?.error === 'string' && data.error
            ? data.error
            : `Something did not go through. Please call or text Sam at ${PHONE_DISPLAY}.`,
        );
        return;
      }

      setSubmittedTrack(data.track === 'sole_proprietor' ? 'sole_proprietor' : 'business');
      if (typeof data.areaCode === 'string' && data.areaCode) setAreaCode(data.areaCode);
      setEin('');
      setStatus('submitted');
    } catch {
      setFormError(`Could not submit right now. Please call or text Sam at ${PHONE_DISPLAY}.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="verify-form" onSubmit={onSubmit} noValidate>
      <div className="verify-trust">
        <p className="meta">How your info is handled</p>
        <p>
          Sent over encrypted HTTPS for carrier registration with our partner (Twilio). Your EIN is
          deleted from RevWise as soon as your carrier registration is submitted.
        </p>
      </div>

      <div className="verify-summary">
        <div className="verify-summary-head">
          <p className="meta">On file for {shopName}</p>
          <button
            type="button"
            className="verify-edit-btn"
            onClick={() => setEditingDetails((prev) => !prev)}
          >
            {editingDetails ? 'Done' : 'Edit'}
          </button>
        </div>

        {!editingDetails ? (
          <dl className="verify-dl">
            <div>
              <dt>Contact</dt>
              <dd>{ownerName || 'Not set'}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{email || 'Not set'}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd className="num">{phone || 'Not set'}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>{website || 'Not set'}</dd>
            </div>
          </dl>
        ) : (
          <div className="verify-edit-grid">
            <label className="field">
              <span>Owner or contact name</span>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                aria-invalid={Boolean(fields.ownerName)}
              />
              {fields.ownerName && <em className="field-error">{fields.ownerName}</em>}
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(fields.email)}
              />
              {fields.email && <em className="field-error">{fields.email}</em>}
            </label>
            <label className="field">
              <span>Phone number</span>
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={Boolean(fields.phone)}
              />
              {fields.phone && <em className="field-error">{fields.phone}</em>}
            </label>
            <label className="field">
              <span>Shop website</span>
              <input
                type="url"
                placeholder="https://yourshop.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                aria-invalid={Boolean(fields.website)}
              />
              {fields.website && <em className="field-error">{fields.website}</em>}
            </label>
          </div>
        )}
      </div>

      <div className="field">
        <label htmlFor="verify-legal-name">Legal business name</label>
        <input
          id="verify-legal-name"
          type="text"
          autoComplete="organization"
          value={legalBusinessName}
          onChange={(e) => setLegalBusinessName(e.target.value)}
          aria-invalid={Boolean(fields.legalBusinessName)}
        />
        <span className="verify-help">
          Exact spelling on your IRS EIN letter (CP 575) or tax return - for example &quot;Smith Flowers LLC&quot;,
          not just the sign on the door.
        </span>
        {fields.legalBusinessName && <em className="field-error">{fields.legalBusinessName}</em>}
      </div>

      <fieldset className="verify-fieldset">
        <legend className="verify-legend">Business type</legend>
        <div className="verify-choices" role="radiogroup" aria-label="Business type">
          {BUSINESS_TYPE_OPTIONS.map((opt) => {
            const active = businessType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={active ? 'verify-choice verify-choice-active' : 'verify-choice'}
                onClick={() => {
                  setBusinessType(opt.id);
                  if (opt.id === 'sole_proprietor') {
                    setEin('');
                    setFields((prev) => {
                      const copy = { ...prev };
                      delete copy.ein;
                      return copy;
                    });
                  }
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {fields.businessType && <em className="field-error">{fields.businessType}</em>}
      </fieldset>

      {isSoleProp ? (
        <div className="verify-sole-note">
          No EIN needed. Once submitted, Twilio will text a quick confirmation code to{' '}
          <span className="num">{phone || 'your cell'}</span> - just reply YES.
        </div>
      ) : (
        <div className="field">
          <div className="verify-label-row">
            <label htmlFor="verify-ein">Federal EIN</label>
            <button
              type="button"
              className="verify-edit-btn"
              onClick={() => setShowEin((prev) => !prev)}
            >
              {showEin ? 'Hide' : 'Show'}
            </button>
          </div>
          <input
            id="verify-ein"
            type={showEin ? 'text' : 'password'}
            inputMode="numeric"
            autoComplete="off"
            spellCheck={false}
            placeholder="12-3456789"
            className="num"
            value={ein}
            onChange={(e) => setEin(formatEinInput(e.target.value))}
            aria-invalid={Boolean(fields.ein)}
          />
          <span className="verify-help">
            9-digit Employer Identification Number from your IRS letter or tax return.
          </span>
          {fields.ein && <em className="field-error">{fields.ein}</em>}
        </div>
      )}

      <div className="verify-address-block">
        {prefilledAddressOk && (
          <label className="verify-check">
            <input
              type="checkbox"
              checked={sameAddress}
              onChange={(e) => {
                const checked = e.target.checked;
                setSameAddress(checked);
                if (checked) {
                  setStreet(prefill.street || '');
                  setCity(prefill.city || '');
                  setStateCode(prefill.state || '');
                  setPostalCode(prefill.postalCode || '');
                }
              }}
            />
            <span>
              My IRS / tax address is the same as <strong>{formattedPrefillAddress}</strong>
            </span>
          </label>
        )}

        {!sameAddress && (
          <div className="verify-address-grid">
            <label className="field verify-col-full">
              <span>Business street address (as on IRS paperwork)</span>
              <input
                type="text"
                autoComplete="street-address"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                aria-invalid={Boolean(fields.street)}
              />
              {fields.street && <em className="field-error">{fields.street}</em>}
            </label>
            <label className="field">
              <span>City</span>
              <input
                type="text"
                autoComplete="address-level2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-invalid={Boolean(fields.city)}
              />
              {fields.city && <em className="field-error">{fields.city}</em>}
            </label>
            <label className="field">
              <span>State</span>
              <input
                type="text"
                maxLength={2}
                placeholder="LA"
                autoComplete="address-level1"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2))}
                aria-invalid={Boolean(fields.state)}
              />
              {fields.state && <em className="field-error">{fields.state}</em>}
            </label>
            <label className="field">
              <span>ZIP code</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder="70605"
                autoComplete="postal-code"
                className="num"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                aria-invalid={Boolean(fields.postalCode)}
              />
              {fields.postalCode && <em className="field-error">{fields.postalCode}</em>}
            </label>
          </div>
        )}
      </div>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" className="btn btn-lg" disabled={submitting}>
        {submitting ? 'Submitting to carriers...' : 'Submit to carriers'}
      </button>

      <p className="verify-fallback">
        Rather give this over the phone? Call or text Sam at{' '}
        <a href={`tel:${PHONE_TEL}`} className="num nowrap">
          {PHONE_DISPLAY}
        </a>
        .
      </p>
    </form>
  );
}
