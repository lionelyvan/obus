'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronUpIcon, ZapIcon } from 'lucide-react'
import { useLang } from '@/lib/i18n'

type Rating = 'good' | 'needs-improvement' | 'poor'
type MetricName = 'LCP' | 'FCP' | 'TTFB' | 'CLS' | 'INP'
type Reading = { value: number; rating: Rating }

const COLORS: Record<Rating, string> = {
  good: '#30D158',
  'needs-improvement': '#FF9F0A',
  poor: '#FF453A',
}

const LABELS: Record<MetricName, { en: string; fr: string }> = {
  LCP: { en: 'Largest paint', fr: 'Affichage principal' },
  FCP: { en: 'First paint', fr: 'Premier affichage' },
  TTFB: { en: 'Server response', fr: 'Réponse du serveur' },
  CLS: { en: 'Layout shift', fr: 'Stabilité visuelle' },
  INP: { en: 'Interaction', fr: 'Interaction' },
}

function format(name: MetricName, value: number, fr = false) {
  const n = (x: string) => (fr ? x.replace('.', ',') : x)
  if (name === 'CLS') return n(value.toFixed(3))
  return value >= 1000 ? `${n((value / 1000).toFixed(2))} s` : `${Math.round(value)} ms`
}

/**
 * Real Core Web Vitals, measured in the visitor's own browser — nothing is
 * hard-coded, so it can never claim more than the page actually delivers.
 */
export function VitalsBadge() {
  const [metrics, setMetrics] = useState<Partial<Record<MetricName, Reading>>>({})
  const [open, setOpen] = useState(false)
  const { lang } = useLang()

  useEffect(() => {
    let alive = true
    import('web-vitals').then(({ onLCP, onFCP, onTTFB, onCLS, onINP }) => {
      if (!alive) return
      const update = (m: { name: string; value: number; rating: Rating }) =>
        setMetrics((prev) => ({ ...prev, [m.name]: { value: m.value, rating: m.rating } }))
      onLCP(update, { reportAllChanges: true })
      onFCP(update)
      onTTFB(update)
      onCLS(update, { reportAllChanges: true })
      onINP(update, { reportAllChanges: true })
    })
    return () => {
      alive = false
    }
  }, [])

  const lcp = metrics.LCP
  if (!lcp) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-4 z-40 text-[12px]"
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-background/75 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="space-y-2 px-4 pb-1 pt-3">
                {(Object.keys(LABELS) as MetricName[]).map((name) => {
                  const m = metrics[name]
                  return (
                    <li key={name} className="flex items-center justify-between gap-6">
                      <span className="text-muted-foreground">
                        {LABELS[name][lang]} <span className="opacity-60">· {name}</span>
                      </span>
                      <span className="flex items-center gap-2 tabular-nums text-foreground">
                        {m ? format(name, m.value, lang === 'fr') : '—'}
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: m ? COLORS[m.rating] : 'var(--border)' }}
                        />
                      </span>
                    </li>
                  )
                })}
              </ul>
              <p className="max-w-[16rem] px-4 pb-2 pt-3 leading-snug text-muted-foreground/80">
                {lang === 'fr' ? 'Mesuré en direct sur votre appareil. L’interaction apparaît après votre premier clic ou toucher.' : 'Measured live on your device. Interaction appears after your first click or tap.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-foreground"
        >
          <ZapIcon className="h-3.5 w-3.5" style={{ color: COLORS[lcp.rating] }} />
          <span className="font-medium">{lang === 'fr' ? 'Cette page s’est chargée en' : 'This page loaded in'}</span>
          <span className="tabular-nums">{format('LCP', lcp.value, lang === 'fr')}</span>
          <ChevronUpIcon
            className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </motion.div>
  )
}
