export const locales = ['fr', 'en'] as const
export type Lang = (typeof locales)[number]
export const defaultLocale: Lang = 'fr'

export const isLocale = (v: string): v is Lang => (locales as readonly string[]).includes(v)

/** Best locale from an Accept-Language header (highest q-value among fr / en). */
export function pickLocale(header: string | null): Lang {
  if (!header) return defaultLocale
  let best: { lang: Lang; q: number } | null = null
  for (const part of header.split(',')) {
    const [tag, ...params] = part.trim().split(';')
    const base = tag.toLowerCase().split('-')[0]
    if (!isLocale(base)) continue
    const q = Number(params.find((p) => p.trim().startsWith('q='))?.split('=')[1] ?? 1)
    if (!best || q > best.q) best = { lang: base, q: Number.isNaN(q) ? 1 : q }
  }
  // Neither French nor English requested → English is the safer international default.
  return best ? best.lang : 'en'
}
