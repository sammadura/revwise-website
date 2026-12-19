import type { Metadata } from 'next';
import VerifyForm, { type VerifyInitialData } from '@/components/VerifyForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Register your local texting number | RevWise',
  description: 'Carrier registration for your shop texting number.',
  robots: { index: false, follow: false },
};

function appOrigin(): string {
  return (process.env.REVWISE_APP_ORIGIN || 'https://app.revwise.us').replace(/\/$/, '');
}

async function loadVerifyToken(token: string): Promise<VerifyInitialData> {
  if (!token || token.length > 128) return { status: 'invalid' };
  try {
    const response = await fetch(
      `${appOrigin()}/public/sms-verify/${encodeURIComponent(token)}`,
      { cache: 'no-store' },
    );
    if (!response.ok) return { status: 'unavailable' };
    const data = (await response.json()) as VerifyInitialData;
    return data && typeof data.status === 'string' ? data : { status: 'invalid' };
  } catch {
    return { status: 'unavailable' };
  }
}

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const initial = await loadVerifyToken(token);
  const areaCode = initial.areaCode || initial.prefill?.areaCode || '';
  const shopName = initial.shopName || initial.prefill?.shopName || '';

  return (
    <section className="book verify-page">
      <div className="wrap">
        <p className="meta">Local texting registration</p>
        <h1>
          {areaCode
            ? `Register your local ${areaCode} texting number`
            : 'Register your local texting number'}
        </h1>
        {initial.status === 'ready' && (
          <p className="lede">
            {shopName ? `For ${shopName}. ` : ''}US cell carriers (AT&amp;T, T-Mobile, Verizon) require
            every business texting customers to register its business info so review texts are not
            blocked as spam.
          </p>
        )}
        <VerifyForm token={token} initial={initial} />
      </div>
    </section>
  );
}
