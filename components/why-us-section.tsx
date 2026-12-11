'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRightIcon, GaugeIcon, HandshakeIcon, ShieldCheckIcon, TargetIcon, type LucideIcon } from 'lucide-react'
import { useLocalePath, useT } from '@/lib/i18n'

type Bi = { fr: string; en: string }
const reasons: { icon: LucideIcon; title: Bi; text: Bi }[] = [
  {
    icon: HandshakeIcon,
    title: { fr: 'Un seul interlocuteur', en: 'One point of contact' },
    text: { fr: 'La personne qui conçoit votre site est celle qui le développe. Rien ne se perd entre les étapes.', en: 'The person who designs your website is the one who builds it. Nothing gets lost between steps.' },
  },
  {
    icon: GaugeIcon,
    title: { fr: 'Une vitesse que vous pouvez vérifier', en: 'Speed you can verify' },
    text: { fr: 'Ce site affiche son temps de chargement réel, sur votre appareil, à chaque visite.', en: 'This site shows its real load time, on your device, on every visit.' },
  },
  {
    icon: ShieldCheckIcon,
    title: { fr: 'Une sécurité visible', en: 'Visible security' },
    text: { fr: 'Pas de cookie, pas de traceur tiers, des protections strictes : ce site s’audite en direct.', en: 'No cookies, no third-party trackers, strict protections: this site audits itself live.' },
  },
  {
    icon: TargetIcon,
    title: { fr: 'Un objectif par page', en: 'One goal per page' },
    text: { fr: 'Chaque page existe pour amener une demande, pas pour faire joli.', en: 'Every page exists to bring an enquiry, not just to look good.' },
  },
]

export function WhyUsSection() {
  const t = useT()
  const lp = useLocalePath()
  return (
    <section id="why" className="px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-14 max-w-3xl">
          <h2 className="mb-5 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Pourquoi OBUS', en: 'Why OBUS' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Des preuves, <span className="text-accent">pas des promesses.</span></>, en: <>Proof, <span className="text-accent">not promises.</span></> })}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="flex gap-5 rounded-3xl border border-border bg-card/60 p-7"
            >
              <r.icon className="mt-1 h-6 w-6 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight">{t(r.title)}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{t(r.text)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Link href={lp('/security')} className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-[filter] hover:brightness-125">
          {t({ fr: 'Voir l’audit de sécurité en direct', en: 'See the live security audit' })}
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
