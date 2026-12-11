'use client'

import Link from 'next/link'
import { ArrowLeftIcon } from 'lucide-react'
import { OrbitLogo } from './orbit-logo'
import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'
import { useLang, useLocalePath } from '@/lib/i18n'

/** Slim header for pages outside the home page (Security, Legal). */
export function SubpageNav({ dark = false }: { dark?: boolean }) {
  const { lang } = useLang()
  const lp = useLocalePath()
  const fr = lang === 'fr'
  return (
    <header className={`${dark ? 'dark ' : ''}fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl`}>
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link href={lp('/')} className="flex items-center gap-2.5 text-foreground" aria-label={fr ? 'OBUS — accueil' : 'OBUS — home'}>
          <span className="block h-8 w-8">
            <OrbitLogo layers={3} size={32} spinSeconds={9} floatSeconds={5} perspective={400} sizes="40px" />
          </span>
          <span className="text-[15px] font-medium tracking-tight">OBUS</span>
        </Link>

        <div className="flex items-center gap-1 text-[13px]">
          <Link href={lp('/security')} className="hidden rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground sm:block">
            {fr ? 'Sécurité' : 'Security'}
          </Link>
          <Link href={lp('/legal')} className="hidden rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground sm:block">
            {fr ? 'Mentions légales' : 'Legal & Privacy'}
          </Link>
          <ThemeToggle />
          <LanguageToggle className="mx-1" />
          <Link
            href={lp('/')}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{fr ? 'Retour au site' : 'Back to site'}</span>
            <span className="sm:hidden">{fr ? 'Site' : 'Site'}</span>
          </Link>
        </div>
      </nav>
    </header>
  )
}
