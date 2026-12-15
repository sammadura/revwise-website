// Every proof number, date, quote and review on the site lives in this one file.
// Change a figure here and it changes everywhere it is shown.
//
// The rule (proof-bank.md): true, read at its source, labelled as what it is, nothing
// stretched. No ranking claim, no dollar figure, no invented shop.

// The Flower Shop of Lake Charles, Louisiana.
// Review counts are Google's own public count for the shop. Requests are from the app's
// production records. Both read on December 14, 2026.
export const LAKE_CHARLES = {
  shop: 'The Flower Shop of Lake Charles',
  place: 'Louisiana',
  reviewsBefore: 318,
  reviewsAfter: 379,
  periodStart: 'July 24',
  periodEnd: 'December 14, 2026',
  requestsSent: '2,608',
  requestsSince: 'July 2026',
  googleListingUrl: 'https://g.page/r/CRMsPzlU1WzNEBM',
} as const;

// Kept unnamed on purpose. No ranking claim and no dollar figure go with it.
export const BRONX = {
  label: 'One Bronx flower shop',
  place: 'New York',
  reviewsBefore: 431,
  reviewsAfter: 501,
  days: 74,
} as const;

// His email reply on August 4, 2026, the day he got his shop's order-email address.
export const OWNER_QUOTE = {
  text: "I'm over the moon!!! Adding it now!",
  name: 'Austin Ramos',
  shop: 'The Flower Shop of Lake Charles',
  context: "The day I sent him his shop's order-email address.",
} as const;

export interface GoogleReview {
  name: string;
  date: string;
  text: string;
}

// Public Google reviews of The Flower Shop of Lake Charles, word for word, typos included.
// Each one came from a customer who got a review request. First name and last initial only.
export const HERO_REVIEW: GoogleReview = {
  name: 'Kaitlyn T.',
  date: 'August 2026',
  text: 'They delivered a beautiful arrangement and I appreciate that I got a text after it was delivered. 10/10',
};

export const REVIEWS: GoogleReview[] = [
  {
    name: 'Colby M.',
    date: 'October 2026',
    text: 'The service was excellent. The product was even better! This is hands-down, the best floral shop in Lake Charles area. I recommend 10 out of 10.',
  },
  {
    name: 'Betsy R.',
    date: 'October 2026',
    text: 'My son recently sent me flowers for my 70th birthday from The Flower Shop. They are absolutely gorgeous!',
  },
  {
    name: 'Blair E.',
    date: 'August 2026',
    text: 'I ordered some flowers from The Flower Shop to be sent to my daughter on her Birthday! They were absolutely gorgeous and delivered same day!',
  },
  {
    name: 'Dwana J.',
    date: 'November 2026',
    text: 'I was extremely pleased with the promptness of the delivery and the quality of the plane I sent. Thank you Flower shop of Lake Charles!',
  },
];
