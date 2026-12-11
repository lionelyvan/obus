'use client'

import { createContext, useCallback, useContext, useLayoutEffect, useMemo } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import type { Lang } from './locale'

export type { Lang } from './locale'

interface LangContext {
  lang: Lang
  setLang: (l: Lang) => void
}

const Ctx = createContext<LangContext>({ lang: 'fr', setLang: () => {} })

// Survives the remount that happens when the [lang] segment changes.
let pendingAnchor: { id: string; top: number } | null = null

/**
 * The language now lives in the URL (/fr, /en) — it is the single source of
 * truth, so search engines index both versions and nothing is stored on the
 * visitor's device. Switching language navigates to the same page in the
 * other language.
 */
export function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  // After switching language, put the visitor back on the section they were reading.
  useLayoutEffect(() => {
    const a = pendingAnchor
    pendingAnchor = null
    if (!a) return
    const el = document.getElementById(a.id)
    if (el) window.scrollBy({ top: el.getBoundingClientRect().top - a.top, behavior: 'instant' })
  }, [])

  const setLang = useCallback(
    (l: Lang) => {
      if (l === lang) return
      const current = Array.from(document.querySelectorAll<HTMLElement>('section[id]')).find(
        (sec) => sec.getBoundingClientRect().bottom > 80,
      )
      pendingAnchor = current ? { id: current.id, top: current.getBoundingClientRect().top } : null
      const target = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${l}`)
      router.replace(`${target}${window.location.hash}`, { scroll: false })
    },
    [lang, pathname, router],
  )

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

/** Pick the right string/value for the current language. */
export function useT() {
  const { lang } = useLang()
  return useCallback(<T,>(v: { fr: T; en: T }) => v[lang], [lang])
}

/** Prefix an internal path with the current language: '/security' → '/fr/security', '/#faq' → '/fr#faq'. */
export function useLocalePath() {
  const { lang } = useLang()
  return useCallback(
    (path: string) => {
      if (path === '/') return `/${lang}`
      if (path.startsWith('/#')) return `/${lang}${path.slice(1)}`
      return `/${lang}${path}`
    },
    [lang],
  )
}
