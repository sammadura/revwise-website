// The offer, the contact details and the list of order systems. One place for each fact.

export const PHONE_DISPLAY = '773-697-6333';
export const PHONE_TEL = '+17736976333';
export const EMAIL = 'sam@getrevwise.com';

export const PRICE_MONTHLY = 99;
export const FREE_DAYS = 14;

export const PRICE_TERMS = [
  'Month-to-month',
  'Cancel anytime with a text',
  '$0 setup',
  `${FREE_DAYS} days free`,
] as const;

export const GUARANTEE =
  "6-month, every-dollar-back guarantee: if you're unhappy for any reason in your first 6 months, text me and I refund everything you've paid.";

// The one competitor line on the site. Contract facts only, never a quality comparison.
// Sources, read December 14, 2026:
// - Podium Terms of Service v7.0, section 8.1 (legal.podium.com): initial term of twelve
//   months, auto-renews. podium.com/pricing: Core at $399 a month.
// - Birdeye Terms and Conditions, sections 2.3 and 6 (birdeye.com/terms): 90 days' written
//   notice of non-renewal, 8% Innovation Fee at auto renewal. Birdeye publishes no price,
//   so none is stated.
export const COMPETITOR_CONTRAST =
  'No 12-month contract like Podium ($399/month). No 90-day cancel notice or 8% renewal fee like Birdeye.';

// The order systems the app takes order emails from today (GHL-Rebuild src/order-systems.js,
// ALLOWED_ORDER_SYSTEMS). Only add a name here once it is supported there.
export interface OrderSystem {
  id: string;
  label: string;
}

export const ORDER_SYSTEMS: OrderSystem[] = [
  { id: 'floranext', label: 'Floranext' },
  { id: 'shopify', label: 'Shopify' },
  { id: 'square_online', label: 'Square Online' },
  { id: 'bloomnation', label: 'BloomNation' },
  { id: 'ftd_mercury', label: 'FTD Mercury' },
  { id: 'woocommerce', label: 'WooCommerce' },
  { id: 'wix_stores', label: 'Wix Stores' },
  { id: 'ecwid', label: 'Ecwid or GoDaddy' },
];

export const ORDER_SYSTEM_OTHER: OrderSystem = { id: 'other', label: 'Something else / not sure' };

// "Floranext, Shopify, ... and Ecwid or GoDaddy"
export const ORDER_SYSTEMS_SENTENCE =
  ORDER_SYSTEMS.slice(0, -1)
    .map((system) => system.label)
    .join(', ') + ` and ${ORDER_SYSTEMS[ORDER_SYSTEMS.length - 1].label}`;

// The calendar shown after the form and on /book. Unset means no calendar: the page says
// "I'll call you" instead. Only an https address is ever put in a frame.
export function bookingUrl(): string | null {
  const value = (process.env.NEXT_PUBLIC_BOOKING_URL || '').trim();
  return /^https:\/\/[^\s"'<>]+$/.test(value) ? value : null;
}
