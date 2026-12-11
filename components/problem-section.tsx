'use client'

import { motion } from 'framer-motion'
import { XIcon } from 'lucide-react'
import { useT } from '@/lib/i18n'

const pains = [
  { fr: 'Le message est flou : on ne comprend pas ce que vous faites, ni pour qui.', en: 'The message is unclear: nobody understands what you do, or who it’s for.' },
  { fr: 'Le design paraît daté, ou identique à celui de tout le monde.', en: 'The design looks dated, or like everyone else’s.' },
  { fr: 'Les pages sont lentes, surtout sur mobile.', en: 'Pages are slow, especially on mobile.' },
  { fr: 'Il n’y a pas de chemin évident pour vous contacter.', en: 'There’s no obvious way to get in touch.' },
]

export function ProblemSection() {
  const t = useT()
  return (
    <section id="problem" className="px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="mb-5 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Le constat', en: 'The problem' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Votre site travaille-t-il <span className="text-accent">vraiment</span> pour vous ?</>, en: <>Is your website <span className="text-accent">really</span> working for you?</> })}
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {t({
              fr: 'Avant de vous appeler, vos prospects regardent votre site. En quelques secondes, ils décident s’ils vous font confiance.',
              en: 'Before they call you, your prospects look at your website. Within seconds, they decide whether to trust you.',
            })}
          </p>
        </motion.div>

        <div className="space-y-3 lg:pt-14">
          {pains.map((p, i) => (
            <motion.div
              key={p.en}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card/60 p-5"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF453A]/15 text-[#FF453A]">
                <XIcon className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
              <p className="text-[15px] leading-relaxed text-foreground">{t(p)}</p>
            </motion.div>
          ))}
          <p className="px-1 pt-3 text-base text-muted-foreground">
            {t({ fr: 'Résultat : des visiteurs qui repartent sans rien dire.', en: 'The result: visitors who leave without a word.' })}
          </p>
        </div>
      </div>
    </section>
  )
}
