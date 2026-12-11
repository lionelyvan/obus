'use client'

import { motion } from 'framer-motion'
import { CompassIcon, ShieldCheckIcon, TargetIcon, SproutIcon, ArrowRightIcon, type LucideIcon } from 'lucide-react'
import { usePrimaryCta } from '@/lib/cta'
import { useT } from '@/lib/i18n'

const items: { icon: LucideIcon; title: { fr: string; en: string }; text: { fr: string; en: string } }[] = [
  { icon: CompassIcon, title: { fr: 'Clair', en: 'Clear' }, text: { fr: 'Votre offre comprise en quelques secondes.', en: 'Your offer understood in a few seconds.' } },
  { icon: ShieldCheckIcon, title: { fr: 'Crédible', en: 'Credible' }, text: { fr: 'Un design sobre, des preuves visibles, des pages rapides.', en: 'Restrained design, visible proof, fast pages.' } },
  { icon: TargetIcon, title: { fr: 'Conçu pour convertir', en: 'Built to convert' }, text: { fr: 'Un parcours simple jusqu’à la demande de contact.', en: 'A simple path to an enquiry.' } },
  { icon: SproutIcon, title: { fr: 'Prêt à évoluer', en: 'Ready to evolve' }, text: { fr: 'Une base propre sur laquelle vous pouvez construire.', en: 'A clean foundation you can build on.' } },
]

export function SolutionSection() {
  const t = useT()
  const cta = usePrimaryCta()
  return (
    <section id="solution" className="bg-card px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-14 max-w-3xl">
          <h2 className="mb-5 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Ce que je fais', en: 'What I do' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Un site pensé comme un <span className="text-accent">outil commercial.</span></>, en: <>A website designed as a <span className="text-accent">sales tool.</span></> })}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-border bg-background/60 p-7"
            >
              <it.icon className="mb-8 h-6 w-6 text-accent" strokeWidth={1.5} />
              <h3 className="mb-2 text-lg font-semibold tracking-tight">{t(it.title)}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t(it.text)}</p>
            </motion.div>
          ))}
        </div>

        <a {...cta.props} className="group mt-10 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-[filter] hover:brightness-125">
          {cta.label}
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  )
}
