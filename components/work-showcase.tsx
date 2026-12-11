'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useReducedMotion } from 'framer-motion'
import { ArrowUpRightIcon } from 'lucide-react'
import { featuredProjects as projects, localize, KIND_LABEL, DEFAULT_ROLE } from '@/lib/projects'
import { useLang } from '@/lib/i18n'
import { ProjectVisual } from './project-visual'
import { TiltCard } from './tilt-card'

const STEP_VH = 80 // scroll distance (in viewport heights) given to each project

function hostname(url: string) {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}

/**
 * Apple-style pinned showcase: the stage stays fixed while scrolling
 * moves through the projects one by one.
 */
export function WorkShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const [active, setActive] = useState(0)
  const count = projects.length

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(count - 1, Math.max(0, Math.floor(v * count))))
  })

  const jumpTo = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const range = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / count) * range, behavior: 'smooth' })
  }

  const project = localize(projects[active], lang)
  const tags = Array.from(new Set(project.tags.filter(Boolean))).slice(0, 6)
  const dur = reduce ? 0.01 : 0.55

  return (
    <div ref={ref} style={{ height: `${count * STEP_VH + 20}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-10 px-6 md:px-12 lg:px-16">
          {/* Copy */}
          <div className="col-span-5">
            <p className="mb-6 text-sm tabular-nums text-muted-foreground">
              <span className="text-foreground">{String(active + 1).padStart(2, '0')}</span>
              {' / '}
              {String(count).padStart(2, '0')}
            </p>

            <div className="min-h-[30rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: reduce ? 0 : 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: reduce ? 0 : -16, filter: 'blur(6px)' }}
                  transition={{ duration: dur, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {KIND_LABEL[project.kind][lang]}
                    </span>
                    {project.industry && <span className="text-sm text-muted-foreground">{project.industry}</span>}
                  </div>
                  <h3 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground lg:text-6xl">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground lg:text-lg">
                      {project.description}
                    </p>
                  )}
                  <p className="mt-5 max-w-md text-sm text-foreground">
                    <span className="text-muted-foreground">{lang === 'fr' ? 'Mon rôle : ' : 'My role: '}</span>
                    {(project.role ?? DEFAULT_ROLE)[lang]}
                  </p>
                  {project.problem && (
                    <p className="mt-3 max-w-md text-sm text-foreground">
                      <span className="text-muted-foreground">{lang === 'fr' ? 'Problème : ' : 'Problem: '}</span>
                      {project.problem[lang]}
                    </p>
                  )}
                  {project.result && (
                    <p className="mt-3 max-w-md text-sm text-foreground">
                      <span className="text-muted-foreground">{lang === 'fr' ? 'Résultat : ' : 'Result: '}</span>
                      {project.result[lang]}
                    </p>
                  )}
                  {project.testimonial && (
                    <blockquote className="mt-4 max-w-md border-l-2 border-accent pl-4 text-sm italic text-foreground">
                      “{project.testimonial[lang]}”
                      <footer className="mt-1 not-italic text-muted-foreground">— {project.testimonial.author}</footer>
                    </blockquote>
                  )}
                  {tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-1.5 text-base font-medium text-accent transition-[filter] duration-300 hover:brightness-125"
                  >
                    {lang === 'fr' ? 'Voir le site' : 'Visit website'}
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress rail */}
            <div className="mt-10 flex items-center gap-2" role="tablist" aria-label={lang === 'fr' ? 'Projets' : 'Projects'}>
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={p.title}
                  onClick={() => jumpTo(i)}
                  className="group relative h-6 flex-1 max-w-14"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-secondary">
                    <motion.span
                      className="block h-full rounded-full bg-accent"
                      initial={false}
                      animate={{ width: i <= active ? '100%' : '0%' }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Stage */}
          <div className="relative col-span-7">
            <div
              aria-hidden
              className="absolute -inset-10 rounded-[3rem] bg-accent/20 blur-3xl"
              style={{ opacity: 0.55 }}
            />
            <TiltCard max={6} className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 border-b border-border bg-secondary/70 px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                  </div>
                  <div className="mx-auto min-w-0 max-w-[60%] flex-1 truncate rounded-md bg-background/70 px-3 py-1 text-center text-xs text-muted-foreground">
                    {hostname(project.url)}
                  </div>
                  <div className="w-10" />
                </div>

                <div className="relative aspect-[16/10] bg-secondary">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={active}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: reduce ? 1 : 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
                      transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ProjectVisual
                        src={project.image}
                        title={project.title}
                        sizes="(min-width: 1280px) 700px, 58vw"
                        priority={active === 0}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </div>
  )
}
