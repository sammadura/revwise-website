import type { GoogleReview } from '@/lib/proof';

export function Stars() {
  return (
    <span className="stars" role="img" aria-label="Five stars">
      ★★★★★
    </span>
  );
}

// One public Google review, word for word, shown like a receipt. The text comes from
// lib/proof.ts and is never edited here.
export default function ReviewReceipt({
  review,
  shop,
  listingUrl,
}: {
  review: GoogleReview;
  shop: string;
  listingUrl: string;
}) {
  return (
    <figure className="receipt">
      <p className="meta receipt-top">
        <span>Google review</span>
        <Stars />
      </p>
      <blockquote>{review.text}</blockquote>
      <figcaption>
        <span>
          {review.name} · <span className="num">{review.date}</span>
        </span>
        <span>
          A customer of {shop}, after a text like this one.{' '}
          <a href={listingUrl} target="_blank" rel="noopener noreferrer">
            See it on Google
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
