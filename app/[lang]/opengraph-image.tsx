import { ImageResponse } from 'next/og'
import { isLocale, defaultLocale } from '@/lib/locale'
import { seo } from '@/lib/seo'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params
  const s = seo[isLocale(raw) ? raw : defaultLocale]
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #000000 0%, #0b1a2e 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 34, color: '#2997ff', letterSpacing: 6, marginBottom: 36 }}>{s.imageEyebrow}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{s.imageTitle}</div>
        <div style={{ fontSize: 30, color: '#a1a1a6', marginTop: 40 }}>obus.company</div>
      </div>
    ),
    size,
  )
}
