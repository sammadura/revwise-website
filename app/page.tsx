import type { Metadata } from 'next';
import Image from 'next/image';
import LeadForm from '@/components/LeadForm';
import ReviewReceipt, { Stars } from '@/components/ReviewReceipt';
import SmsText from '@/components/SmsText';
import {
  COMPETITOR_CONTRAST,
  EMAIL,
  GUARANTEE,
  ORDER_SYSTEMS_SENTENCE,
  PHONE_DISPLAY,
  PHONE_TEL,
  PRICE_MONTHLY,
  PRICE_TERMS,
  bookingUrl,
} from '@/lib/offer';
import { BRONX, HERO_REVIEW, LAKE_CHARLES, OWNER_QUOTE, REVIEWS } from '@/lib/proof';

export const metadata: Metadata = { alternates: { canonical: '/' } };

function Phone() {
  return (
    <a href={`tel:${PHONE_TEL}`} className="num nowrap">
      {PHONE_DISPLAY}
    </a>
  );
}

export default function Home() {
  const calendar = bookingUrl();

  return (
    <>
      {/* 2. Hero: the promise on the left, the real text and a real review on the right */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="meta">For independent flower shops</p>
            <h1>More orders direct from your customers, fewer through wire services.</h1>
            <p className="lede">
              After every delivery, your customer gets a polite text and email from your shop asking for a Google
              review. More reviews give the next person a reason to order from you directly. Sympathy orders are
              skipped automatically. I set it up with you on a 10-minute call using the order emails you already get.
            </p>
            <a className="btn" href="#start">
              Get set up in 10 minutes
            </a>
            <p className="hero-more">
              <a href="#the-text">See the exact text</a>
            </p>
          </div>
          <div className="hero-show">
            <SmsText />
            <ReviewReceipt review={HERO_REVIEW} shop={LAKE_CHARLES.shop} listingUrl={LAKE_CHARLES.googleListingUrl} />
          </div>
        </div>
      </section>

      {/* 3. Real proof, as a ledger */}
      <section className="band" id="results">
        <div className="wrap">
          <h2>Two flower shops, counted by Google</h2>

          <div className="ledger">
            <div className="ledger-row">
              <p className="ledger-who">
                {LAKE_CHARLES.shop}
                <span className="meta">{LAKE_CHARLES.place}</span>
              </p>
              <p className="ledger-stat">
                <b className="num" aria-label={`${LAKE_CHARLES.reviewsBefore} to ${LAKE_CHARLES.reviewsAfter}`}>
                  {LAKE_CHARLES.reviewsBefore} → {LAKE_CHARLES.reviewsAfter}
                </b>
                <span className="meta">Google reviews</span>
              </p>
              <p className="ledger-what">
                Google&apos;s own count, from{' '}
                <span className="num">
                  {LAKE_CHARLES.periodStart} to {LAKE_CHARLES.periodEnd}
                </span>
                , with my review requests running. <span className="num">{LAKE_CHARLES.requestsSent}</span> requests
                sent since <span className="num">{LAKE_CHARLES.requestsSince}</span>.
              </p>
            </div>
            <div className="ledger-row">
              <p className="ledger-who">
                {BRONX.label}
                <span className="meta">{BRONX.place}</span>
              </p>
              <p className="ledger-stat">
                <b className="num" aria-label={`${BRONX.reviewsBefore} to ${BRONX.reviewsAfter}`}>
                  {BRONX.reviewsBefore} → {BRONX.reviewsAfter}
                </b>
                <span className="meta">Google reviews</span>
              </p>
              <p className="ledger-what">
                In <span className="num">{BRONX.days} days</span> with the requests running.
              </p>
            </div>
            <div className="ledger-row">
              <p className="ledger-who">
                {OWNER_QUOTE.name}
                <span className="meta">{OWNER_QUOTE.shop}</span>
              </p>
              <blockquote className="ledger-quote">
                <p>&ldquo;{OWNER_QUOTE.text}&rdquo;</p>
                <footer>{OWNER_QUOTE.context}</footer>
              </blockquote>
            </div>
          </div>
          <p className="note">
            The Lake Charles shop was getting reviews before me too, so I don&apos;t claim every new one. Your numbers
            will depend on how many orders you deliver.
          </p>

          <h3 className="sub-h">What that shop&apos;s customers wrote on Google</h3>
          <ul className="lines">
            {REVIEWS.map((review) => (
              <li key={review.name}>
                <Stars />
                <blockquote>{review.text}</blockquote>
                <p className="meta">
                  {review.name} · {review.date}
                </p>
              </li>
            ))}
          </ul>
          <p className="note">
            Public Google reviews of {LAKE_CHARLES.shop}, word for word, each from a customer who got the ask.{' '}
            <a href={LAKE_CHARLES.googleListingUrl} target="_blank" rel="noopener noreferrer">
              See the shop&apos;s reviews on Google
            </a>
          </p>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="band tint" id="how-it-works">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            <li>
              <span className="meta" aria-hidden="true">
                01
              </span>
              <strong>A 10-minute setup call</strong>
              <p>
                On the call you add one address, <span className="num addr">yourshop@orders.revwise.us</span>, to the
                order emails you already get from {ORDER_SYSTEMS_SENTENCE}. No new register, no change to your
                website.
              </p>
            </li>
            <li>
              <span className="meta" aria-hidden="true">
                02
              </span>
              <strong>A polite ask after delivery</strong>
              <p>
                Once the flowers have arrived, your customer gets a short text and email in your shop&apos;s name.
                Sympathy and funeral orders are skipped automatically.
              </p>
            </li>
            <li>
              <span className="meta" aria-hidden="true">
                03
              </span>
              <strong>More reviews on Google Maps</strong>
              <p>
                One tap takes your customer to your Google review page. Fresh reviews give people looking for a
                florist a reason to order from you directly, not through a wire service that takes a cut of the
                order.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 5. Pricing */}
      <section className="band" id="pricing">
        <div className="wrap">
          <h2>One price, no contract</h2>
          <div className="price-box">
            <div className="price-left">
              <p className="price num">
                ${PRICE_MONTHLY}
                <span>/ month</span>
              </p>
              <a className="btn" href="#start">
                Get set up in 10 minutes
              </a>
            </div>
            <div className="price-right">
              <ul className="terms">
                {PRICE_TERMS.map((term) => (
                  <li key={term}>{term}</li>
                ))}
                <li>{GUARANTEE}</li>
              </ul>
              <p className="note">{COMPETITOR_CONTRAST}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Capture, then the calendar */}
      <section className="band tint" id="start">
        <div className="wrap start-grid">
          <div>
            <h2>Get set up in 10 minutes</h2>
            <p className="lede">
              {calendar
                ? 'Tell me where to reach you, then pick a time for the call.'
                : "Tell me where to reach you and I'll call you to set it up."}
            </p>
          </div>
          <LeadForm source="home" bookingUrl={calendar} />
        </div>
      </section>

      {/* 7. The founder, five questions */}
      <section className="band founder">
        <div className="wrap founder-grid">
          <Image
            className="founder-photo"
            src="/sam-madura.jpg"
            alt="Sam Madura"
            width={640}
            height={640}
            sizes="(max-width: 700px) 112px, 176px"
          />
          <div className="founder-copy">
            <p className="meta">Founder</p>
            <h2 className="founder-name">Sam Madura</h2>
            <p>
              I started RevWise to get independent flower shops more orders direct from their customers, not through
              wire services that take a cut. RevWise is based in Astoria, New York. Reach me directly at <Phone /> or{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="band asked">
        <div className="wrap asked-grid">
          <h2>Questions florists ask me</h2>
          <div className="asked-list">
            <details>
              <summary>What about sympathy and funeral orders?</summary>
              <p>
                They&apos;re skipped automatically when the order comes in, so those families never get a text or an
                email. And if there&apos;s ever a customer you don&apos;t want asked, text me the name and I&apos;ll take
                them off.
              </p>
            </details>
            <details>
              <summary>Will it work with my order system?</summary>
              <p>
                It works off the order emails your website or wire service already sends you. That covers{' '}
                {ORDER_SYSTEMS_SENTENCE}. Walk-in and phone orders that never send an email aren&apos;t picked up. Not
                sure what you have? I&apos;ll check on the call.
              </p>
            </details>
            <details>
              <summary>Is this okay with Google?</summary>
              <p>
                Yes. Every customer gets the same ask. Nobody is filtered by how happy they are, and nobody is offered
                anything for a review. Google&apos;s rules don&apos;t allow either one.
              </p>
            </details>
            <details>
              <summary>What if a customer doesn&apos;t want the texts?</summary>
              <p>They reply STOP and the texts stop.</p>
            </details>
            <details>
              <summary>How do I cancel?</summary>
              <p>
                Text me at <Phone />. It&apos;s month-to-month, so there&apos;s no contract to get out of.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
