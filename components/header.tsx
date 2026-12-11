'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'
import { OrbitLogo } from './orbit-logo'
import { Magnetic } from './magnetic'
import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'
import { useLang, useLocalePath } from '@/lib/i18n'
import { openPalette } from '@/lib/ui-events'
import { usePrimaryCta } from '@/lib/cta'

const navItems = [
  { name: 'Offers', fr: 'Offres', href: '#offers' },
  { name: 'Projects', fr: 'Projets', href: '#work' },
  { name: 'Process', fr: 'Méthode', href: '#process' },
  { name: 'Contact', fr: 'Contact', href: '#contact' },
]

export function Header() {
  const cta = usePrimaryCta()
  const { lang } = useLang()
  const lp = useLocalePath()
  const fr = lang === 'fr'
  const { scrollY } = useScroll()
  // Apple-style compaction: the nav shrinks and gains a hairline + blur as you scroll
  const paddingY = useTransform(scrollY, [0, 120], [24, 12])
  const logoSize = useTransform(scrollY, [0, 120], [40, 30])
  const bgOpacity = useTransform(scrollY, [0, 120], [0.55, 0.85])
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1])

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        paddingTop: paddingY,
        paddingBottom: paddingY,
        backgroundColor: useTransform(bgOpacity, (v) => `color-mix(in srgb, var(--background) ${v * 100}%, transparent)`),
        borderBottomColor: useTransform(borderOpacity, (v) => `color-mix(in srgb, var(--foreground) ${v * 8}%, transparent)`),
      }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16 backdrop-blur-xl border-b"
    >
      <nav className="flex items-center justify-between max-w-6xl mx-auto">
        <Link href={lp('/')} className="group flex items-center gap-3">
          <motion.div
            style={{ width: logoSize, height: logoSize }}
            className="relative flex-shrink-0"
          >
            <OrbitLogo
              alt="OBUS logo"
              layers={3}
              size={36}
              spinSeconds={9}
              floatSeconds={5}
              perspective={400}
              priority
              sizes="48px"
            />
          </motion.div>
          <span className="text-[15px] font-medium tracking-tight text-foreground">
            OBUS
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={item.href}
                className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {fr ? item.fr : item.name}
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            aria-label={fr ? 'Ouvrir la palette de commandes' : 'Open command palette'}
            className="inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-muted-foreground transition-colors duration-300 hover:bg-secondary hover:text-foreground"
          >
            <SearchIcon className="h-[18px] w-[18px]" />
          </button>
          <ThemeToggle />
          <LanguageToggle className="ml-1" />
          <div className="hidden md:block ml-2">
          <Magnetic>
            <motion.a
              {...cta.props}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 whitespace-nowrap px-5 py-2 text-[13px] font-medium bg-accent text-accent-foreground rounded-full hover:brightness-110 transition-[filter] duration-300"
            >
              {cta.shortLabel}
            </motion.a>
          </Magnetic>
          </div>
        </div>
      </nav>
    </motion.header>
  )
}