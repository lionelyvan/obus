import type { Lang } from './locale'

export const SITE_URL = 'https://www.obus.company'

type Page = { title: string; description: string }

export const seo: Record<
  Lang,
  {
    ogLocale: string
    home: Page & { ogTitle: string; ogDescription: string }
    security: Page
    legal: Page
    imageAlt: string
    imageEyebrow: string
    imageTitle: string
  }
> = {
  fr: {
    ogLocale: 'fr_FR',
    home: {
      title: 'OBUS — Sites web de conversion pour entreprises de services',
      description:
        'Studio web à Paris : sites et landing pages rapides, clairs et orientés conversion, pour transformer vos visiteurs en demandes qualifiées.',
      ogTitle: 'OBUS — Un site qui inspire confiance et attire des demandes qualifiées',
      ogDescription: 'Studio web à Paris : sites et landing pages rapides, clairs et orientés conversion.',
    },
    security: {
      title: 'Sécurité — Centre de confiance OBUS',
      description:
        'Un site qui s’audite en direct dans votre navigateur : vrais en-têtes, vrais cookies, vraies connexions.',
    },
    legal: {
      title: 'Mentions légales & confidentialité — OBUS',
      description: 'Mentions légales et politique de confidentialité : collecter le minimum, vérifier le reste.',
    },
    imageAlt: 'OBUS — Studio web à Paris',
    imageEyebrow: 'OBUS · STUDIO WEB',
    imageTitle: 'Un site qui inspire confiance et attire des demandes qualifiées.',
  },
  en: {
    ogLocale: 'en_GB',
    home: {
      title: 'OBUS — Conversion-focused websites for service businesses',
      description:
        'Web studio in Paris: fast, clear, conversion-focused websites and landing pages that turn visitors into qualified enquiries.',
      ogTitle: 'OBUS — A website that builds trust and brings in qualified enquiries',
      ogDescription: 'Web studio in Paris: fast, clear, conversion-focused websites and landing pages.',
    },
    security: {
      title: 'Security — OBUS Trust Center',
      description: 'A site that audits itself live in your browser: real headers, real cookies, real connections.',
    },
    legal: {
      title: 'Legal notice & privacy — OBUS',
      description: 'Legal notice and privacy policy: collect the minimum, verify the rest.',
    },
    imageAlt: 'OBUS — Web studio in Paris',
    imageEyebrow: 'OBUS · WEB STUDIO',
    imageTitle: 'A website that builds trust and brings in qualified enquiries.',
  },
}

/** canonical + hreflang alternates for a page ('' = home). */
export function alternatesFor(lang: Lang, path: '' | '/security' | '/legal') {
  return {
    canonical: `/${lang}${path}`,
    languages: { fr: `/fr${path}`, en: `/en${path}`, 'x-default': `/fr${path}` },
  }
}
