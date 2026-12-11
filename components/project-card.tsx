'use client'

import { motion } from 'framer-motion'
import { ProjectVisual } from './project-visual'
import { useLang } from '@/lib/i18n'
import { ArrowUpRightIcon, GithubIcon } from 'lucide-react'
import { KIND_LABEL, type ProjectKind } from '@/lib/projects'

interface ProjectCardProps {
  title: string
  industry?: string
  challenge?: string
  description: string
  tags: string[]
  image: string
  url: string
  githubUrl?: string
  kind?: ProjectKind
  index: number
}

export function ProjectCard({
  title,
  industry,
  challenge,
  description,
  tags,
  image,
  url,
  githubUrl,
  kind,
  index,
}: ProjectCardProps) {
  const { lang } = useLang()
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group flex flex-col h-full"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary mb-5 block shadow-[0_1px_1px_rgba(0,0,0,0.3)] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-shadow duration-500"
      >
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full"
        >
          <ProjectVisual
            src={image}
            title={title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 38vw"
            className="transition-all duration-700 group-hover:brightness-105"
          />
        </motion.div>
      </a>

      <div className="space-y-2 flex-1 flex flex-col px-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          {industry && (
            <span className="text-xs text-muted-foreground">
              {industry}
            </span>
          )}
        </div>

        {kind && (
          <span className="mb-1 inline-block w-fit rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
            {KIND_LABEL[kind][lang]}
          </span>
        )}
        <p className="text-[15px] text-muted-foreground leading-relaxed">
          {description}
        </p>

        <div className="flex items-center gap-4 pt-3 mt-auto">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent hover:brightness-125 transition-[filter] duration-300"
          >
            {lang === 'fr' ? 'Voir le site' : 'Visit website'}
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              aria-label={`${title} on GitHub`}
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}