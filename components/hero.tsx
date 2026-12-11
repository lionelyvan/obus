'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRightIcon, ChevronDownIcon, ChevronRightIcon } from 'lucide-react'
import { OrbitLogo } from './orbit-logo'
import { Magnetic } from './magnetic'
import { usePrimaryCta } from '@/lib/cta'
import { useT } from '@/lib/i18n'
import { site } from '@/lib/site'

export function Hero() {
  const t = useT()
  const cta = usePrimaryCta()
  const sectionRef = useRef<HTMLElement>(null)

  // The headline settles into the page as you scroll past it.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center"
    >
      <motion.div style={{ scale, opacity, y }} className="relative mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-7 h-[84px] w-[84px] md:mb-9 md:h-[116px] md:w-[116px]"
        >
          <OrbitLogo layers={9} size={116} spinSeconds={14} floatSeconds={6} perspective={900} shadow priority sizes="128px" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-[15px] font-medium text-accent md:text-base"
        >
          {t({ fr: `Studio web · ${site.city}`, en: `Web studio · ${site.city}` })}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground md:text-6xl lg:text-7xl"
        >
          {t({
            fr: <>Un site qui inspire confiance et attire des <span className="text-accent">demandes qualifiées.</span></>,
            en: <>A website that builds trust and brings in <span className="text-accent">qualified enquiries.</span></>,
          })}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          {t({
            fr: 'Je conçois et développe des sites et landing pages rapides, clairs et orientés conversion pour les entreprises de services et leurs fondateurs. Un seul interlocuteur, du cadrage à la mise en ligne.',
            en: 'I design and build fast, clear, conversion-focused websites and landing pages for service businesses and their founders. One point of contact, from scoping to launch.',
          })}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic>
            <a
              {...cta.props}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-accent-foreground transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]"
            >
              {cta.label}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <a
            href="#work"
            className="group inline-flex items-center gap-1 px-5 py-3.5 text-[15px] font-medium text-accent transition-[filter] hover:brightness-125"
          >
            {t({ fr: 'Voir les projets', en: 'See the projects' })}
            <ChevronRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        {site.scopingCallIsFree && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-sm text-muted-foreground"
          >
            {t({ fr: 'Appel de cadrage gratuit, sans engagement.', en: 'Free scoping call, no commitment.' })}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 hidden md:block"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDownIcon className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  )
}
