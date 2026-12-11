import type { Metadata } from 'next'
import { SubpageNav } from '@/components/subpage-nav'
import { SecurityAudit } from '@/components/security-audit'
import { isLocale } from '@/lib/locale'
import { alternatesFor, seo } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return {
    title: seo[lang].security.title,
    description: seo[lang].security.description,
    alternates: alternatesFor(lang, '/security'),
    openGraph: { type: 'website', siteName: 'OBUS', locale: seo[lang].ogLocale, title: seo[lang].security.title, description: seo[lang].security.description },
  }
}

export default function SecurityPage() {
  return (
    <>
      <SubpageNav dark />
      <main>
        <SecurityAudit />
      </main>
    </>
  )
}
