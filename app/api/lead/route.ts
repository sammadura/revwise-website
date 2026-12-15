import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { EMAIL, ORDER_SYSTEMS, ORDER_SYSTEM_OTHER } from '@/lib/offer';

// The form on / and /book posts here. The lead is handed to Sam first (email, and Telegram
// when it is set up) and only then does the page move on to booking. If neither channel
// takes it, this answers with an error so the page tells the visitor to call or text. A
// lead that was dropped is never reported as a success.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SYSTEM_LABELS = new Map(
  [...ORDER_SYSTEMS, ORDER_SYSTEM_OTHER].map((system) => [system.id, system.label]),
);
const SOURCES = new Set(['home', 'book']);
const MAX_BODY_BYTES = 4000;

// What the visitor agreed to under the form, kept with the lead.
const CONSENT_TEXT =
  'By sending this, you agree to get calls and texts from me, Sam Madura at RevWise, about setting up your shop. Message and data rates may apply. Reply STOP to opt out.';

interface Lead {
  name: string;
  shop: string;
  phone: string;
  orderSystem: string;
  source: string;
  receivedAt: string;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

// US numbers only: ten digits, with or without a leading 1.
function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  let digits = value.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  if (digits.length !== 10 || digits[0] === '0' || digits[0] === '1') return null;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function bad(status: number, error: string, fields?: Record<string, string>) {
  return NextResponse.json({ ok: false, error, ...(fields ? { fields } : {}) }, { status });
}

function leadLines(lead: Lead): string[] {
  return [
    `Name: ${lead.name}`,
    `Shop: ${lead.shop}`,
    `Cell: ${lead.phone}`,
    `Order system: ${lead.orderSystem}`,
    `Form: ${lead.source === 'book' ? 'getrevwise.com/book' : 'getrevwise.com'}`,
    `Received: ${lead.receivedAt}`,
  ];
}

async function sendEmail(lead: Lead): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error('[LEAD] Email not sent: GMAIL_USER or GMAIL_APP_PASSWORD is missing');
    return false;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: `"RevWise website" <${user}>`,
      to: process.env.LEAD_NOTIFY_EMAIL || EMAIL,
      subject: `New setup lead: ${lead.shop} (${lead.name})`,
      text: [
        'A florist filled in the setup form.',
        '',
        ...leadLines(lead),
        '',
        'They agreed to this under the form:',
        CONSENT_TEXT,
      ].join('\n'),
    });
    return true;
  } catch (error) {
    console.error('[LEAD] Email send failed:', error);
    return false;
  }
}

async function sendTelegram(lead: Lead): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_NOTIFY_CHAT_ID;
  if (!token || !chatId) return false;
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: ['New RevWise setup lead', '', ...leadLines(lead)].join('\n'),
      }),
    });
    if (!response.ok) {
      console.error(`[LEAD] Telegram send failed: ${response.status} ${await response.text()}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[LEAD] Telegram send failed:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  // A form on another site has no business posting here.
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = '';
    }
    if (originHost !== host) return bad(403, 'forbidden');
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return bad(400, 'invalid');
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return bad(400, 'invalid');
    body = parsed as Record<string, unknown>;
  } catch {
    return bad(400, 'invalid');
  }

  // Honeypot: a field people never see. Anything in it is refused, and the page shows the
  // call-or-text message, so a real person caught by autofill still has a way through.
  if (typeof body.rw_extra === 'string' && body.rw_extra.trim() !== '') {
    console.warn('[LEAD] Refused: honeypot field was filled');
    return bad(400, 'invalid');
  }

  const name = clean(body.name, 80);
  const shop = clean(body.shop, 120);
  const phone = normalizePhone(body.phone);
  const systemId = clean(body.orderSystem, 40);
  const orderSystem = SYSTEM_LABELS.get(systemId);
  const source = clean(body.source, 10);

  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = 'Add your name.';
  if (shop.length < 2) fields.shop = "Add your shop's name.";
  if (!phone) fields.phone = 'Add a 10-digit cell number.';
  if (!orderSystem) fields.orderSystem = 'Pick your order system.';
  if (Object.keys(fields).length > 0 || !phone || !orderSystem) return bad(400, 'validation', fields);

  const lead: Lead = {
    name,
    shop,
    phone,
    orderSystem,
    source: SOURCES.has(source) ? source : 'home',
    receivedAt: new Date().toISOString(),
  };

  const [emailed, telegrammed] = await Promise.all([sendEmail(lead), sendTelegram(lead)]);

  if (!emailed && !telegrammed) {
    // Nothing reached Sam. Keep the details in the function log so the lead can be recovered,
    // and tell the visitor to call or text instead of pretending it worked.
    console.error('[LEAD] NOT DELIVERED, recover from this line:', JSON.stringify(lead));
    return bad(502, 'delivery');
  }
  if (!emailed) console.error('[LEAD] Reached Telegram only, the email failed:', lead.shop);

  return NextResponse.json({ ok: true });
}
