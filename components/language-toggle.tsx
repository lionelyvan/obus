'use client'

import { motion } from 'framer-motion'
import { useLang, type Lang } from '@/lib/i18n'

/** FR / EN pill with a sliding highlight — used in every header. */
export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div
      role="tablist"
      aria-label="Language / Langue"
      className={`relative flex rounded-full border border-border bg-secondary/50 p-0.5 text-[11px] ${className}`}
    >
      {(['fr', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          role="tab"
          type="button"
          aria-selected={lang === l}
          onClick={() => setLang(l)}
          className="relative z-10 rounded-full px-2.5 py-1 font-medium uppercase transition-colors"
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-accent"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className={lang === l ? 'text-accent-foreground' : 'text-muted-foreground'}>{l}</span>
        </button>
      ))}
    </div>
  )
}
