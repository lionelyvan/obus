'use client'

import { motion } from 'framer-motion'
import { featuredProjects, localize } from '@/lib/projects'
import { useT, useLang } from '@/lib/i18n'
import { ProjectCard } from './project-card'
import { WorkShowcase } from './work-showcase'

export function WorkSection() {
  const t = useT()
  const { lang } = useLang()
  return (
    <section id="work" className="dark bg-background pt-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-4"
        >
          <h2 className="mb-4 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Projets sélectionnés', en: 'Selected projects' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-snug tracking-tight text-foreground md:text-5xl">
            {t({ fr: <>Conçus et développés <span className="text-accent">de A à Z.</span></>, en: <>Designed and built <span className="text-accent">end to end.</span></> })}
          </p>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            {t({
              fr: 'Chaque fiche indique clairement s’il s’agit d’une réalisation client ou d’un prototype produit.',
              en: 'Each project states clearly whether it is client work or a product prototype.',
            })}
          </p>
        </motion.div>
      </div>

      {/* Desktop — pinned, scroll-driven showcase */}
      <div className="hidden md:block">
        <WorkShowcase />
      </div>

      {/* Mobile — simple stacked cards */}
      <div className="grid gap-14 px-6 pb-24 md:hidden">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} {...localize(project, lang)} index={index} />
        ))}
      </div>
    </section>
  )
}
