'use client'

import { SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CommandPalette } from './command-palette'
import { ProjectBrief } from './project-brief'
import { VitalsBadge } from './vitals-badge'
import { openPalette } from '@/lib/ui-events'
import { useLang } from '@/lib/i18n'

/** Overlays that live above the page: ⌘K palette, brief configurator, live vitals. */
export function GlobalUI() {
  const [isMac, setIsMac] = useState(true)
  const { lang } = useLang()
  useEffect(() => setIsMac(/Mac|iPhone|iPad/i.test(navigator.userAgent)), [])

  return (
    <>
      <CommandPalette />
      <ProjectBrief />
      <VitalsBadge />

      <button
        type="button"
        onClick={openPalette}
        aria-label={lang === 'fr' ? 'Ouvrir la palette de commandes' : 'Open command palette'}
        className="fixed bottom-4 right-4 z-40 hidden items-center gap-2 rounded-full border border-border bg-background/75 px-3.5 py-2 text-[12px] text-muted-foreground shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors hover:text-foreground md:flex"
      >
        <SearchIcon className="h-3.5 w-3.5" />
        {lang === 'fr' ? 'Actions rapides' : 'Quick actions'}
        <kbd className="rounded-md bg-secondary px-1.5 py-0.5 font-sans text-[11px] text-foreground">
          {isMac ? '⌘' : 'Ctrl'} K
        </kbd>
      </button>
    </>
  )
}
