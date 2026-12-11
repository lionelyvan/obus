import type { MetadataRoute } from 'next'
import { locales } from '@/lib/locale'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/security', '/legal']
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${SITE_URL}/${l}${p}`,
      lastModified: new Date(),
      alternates: { languages: { fr: `${SITE_URL}/fr${p}`, en: `${SITE_URL}/en${p}` } },
    })),
  )
}
