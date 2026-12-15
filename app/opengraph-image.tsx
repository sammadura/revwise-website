import { ImageResponse } from 'next/og';

// The picture shown when the site is shared in a text or on Facebook. Drawn at build time
// from the same words as the page.
export const alt = 'RevWise: more Google reviews for your flower shop, without asking';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const HEADLINE = 'More Google reviews for your flower shop - without asking.';
const EYEBROW = 'FOR INDEPENDENT FLOWER SHOPS';
const FOOT = 'getrevwise.com   773-697-6333';

// The site's own face, fetched once while building. If that fetch fails the picture is
// still drawn, in the default face.
async function loadFace(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}`)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const font = await fetch(match[1]);
    return font.ok ? await font.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [medium, semibold] = await Promise.all([loadFace(500), loadFace(600)]);
  const fonts = [
    ...(medium ? [{ name: 'Geist', data: medium, style: 'normal' as const, weight: 500 as const }] : []),
    ...(semibold ? [{ name: 'Geist', data: semibold, style: 'normal' as const, weight: 600 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#ffffff',
          color: '#111111',
          fontFamily: fonts.length > 0 ? 'Geist' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 600, letterSpacing: '-0.03em' }}>RevWise</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 22, fontWeight: 500, letterSpacing: '0.06em', color: '#555553' }}>
            {EYEBROW}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 20,
              maxWidth: 1000,
              fontSize: 76,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            {HEADLINE}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            paddingTop: 24,
            borderTop: '1px solid #e6e6e2',
            fontSize: 26,
            fontWeight: 500,
            color: '#555553',
          }}
        >
          {FOOT}
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
