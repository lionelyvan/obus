'use client'

import { motion } from 'framer-motion'
import { useT } from '@/lib/i18n'

type Bi = { fr: string; en: string }
const steps: { title: Bi; text: Bi; get: Bi }[] = [
  {
    title: { fr: 'Cadrage', en: 'Scoping' },
    text: { fr: 'Un appel et un brief pour comprendre votre activité, votre cible et votre objectif.', en: 'A call and a brief to understand your business, your audience and your goal.' },
    get: { fr: 'Une compréhension claire de votre besoin.', en: 'A clear understanding of your need.' },
  },
  {
    title: { fr: 'Proposition', en: 'Proposal' },
    text: { fr: 'Périmètre, délai et prix, par écrit, avant tout engagement.', en: 'Scope, timeline and price, in writing, before any commitment.' },
    get: { fr: 'Une proposition écrite.', en: 'A written proposal.' },
  },
  {
    title: { fr: 'Design', en: 'Design' },
    text: { fr: 'Des maquettes validées avec vous avant d’écrire le code.', en: 'Mock-ups approved with you before any code is written.' },
    get: { fr: 'Vous voyez le résultat avant le développement.', en: 'You see the result before development starts.' },
  },
  {
    title: { fr: 'Développement et tests', en: 'Build and testing' },
    text: { fr: 'Construction, puis contrôles sur mobile, vitesse et sécurité de base.', en: 'Build, then checks on mobile, speed and basic security.' },
    get: { fr: 'Un site testé.', en: 'A tested website.' },
  },
  {
    title: { fr: 'Mise en ligne', en: 'Launch' },
    text: { fr: 'Déploiement, transmission des accès et prise en main.', en: 'Deployment, handover of access and onboarding.' },
    get: { fr: 'Un site en ligne et des accès.', en: 'A live website and your access.' },
  },
  {
    title: { fr: 'Suivi (optionnel)', en: 'Support (optional)' },
    text: { fr: 'Évolutions et maintenance après le lancement, si vous le souhaitez.', en: 'Improvements and maintenance after launch, if you want them.' },
    get: { fr: 'Un interlocuteur disponible après la mise en ligne.', en: 'Someone available after launch.' },
  },
]

export function MethodSection() {
  const t = useT()
  return (
    <section id="process" className="bg-card px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-14 max-w-3xl">
          <h2 className="mb-5 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Méthode', en: 'Process' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Une méthode simple, <span className="text-accent">sans surprise.</span></>, en: <>A simple process, <span className="text-accent">no surprises.</span></> })}
          </p>
        </motion.div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <motion.li
              key={s.title.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex flex-col rounded-3xl border border-border bg-background/60 p-7"
            >
              <span className="mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-accent/50 text-sm tabular-nums text-accent">{i + 1}</span>
              <h3 className="mb-2 text-lg font-semibold tracking-tight">{t(s.title)}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t(s.text)}</p>
              <p className="mt-auto border-t border-border pt-4 text-sm text-foreground">
                <span className="text-muted-foreground">{t({ fr: 'Vous obtenez : ', en: 'You get: ' })}</span>
                {t(s.get)}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
