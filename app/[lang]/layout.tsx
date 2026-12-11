import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/inter'
import '../globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { GlobalUI } from '@/components/global-ui'
import { LanguageProvider } from '@/lib/i18n'
import { isLocale, locales } from '@/lib/locale'
import { SITE_URL, alternatesFor, seo } from '@/lib/seo'
import { notFound } from 'next/navigation'

// Inter, tightened up, stands in for SF Pro — closest widely-available
// match to Apple's display/body type language. Self-hosted via Fontsource
// (not next/font/google) since this project has hit Google Fonts build
// failures before.

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const s = seo[lang]
  return {
    metadataBase: new URL(SITE_URL),
    title: s.home.title,
    description: s.home.description,
    alternates: alternatesFor(lang, ''),
    openGraph: {
      type: 'website',
      siteName: 'OBUS',
      locale: s.ogLocale,
      alternateLocale: lang === 'fr' ? ['en_GB'] : ['fr_FR'],
      title: s.home.ogTitle,
      description: s.home.ogDescription,
    },
    twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#FBFBFD',
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return (
    <html lang={lang} className="bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <LanguageProvider lang={lang}>
            {children}
            <GlobalUI />
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
