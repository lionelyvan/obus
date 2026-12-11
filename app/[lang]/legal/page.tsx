import type { Metadata } from 'next'
import { SubpageNav } from '@/components/subpage-nav'
import { LegalDocument } from '@/components/legal-document'
import { isLocale } from '@/lib/locale'
import { alternatesFor, seo } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return {
    title: seo[lang].legal.title,
    description: seo[lang].legal.description,
    alternates: alternatesFor(lang, '/legal'),
    openGraph: { type: 'website', siteName: 'OBUS', locale: seo[lang].ogLocale, title: seo[lang].legal.title, description: seo[lang].legal.description },
  }
}

export default function LegalPage() {
  return (
    <>
      <SubpageNav />
      <LegalDocument />
    </>
  )
}
