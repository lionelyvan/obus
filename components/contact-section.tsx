'use client'

import { motion } from 'framer-motion'
import { ArrowRightIcon, LinkedinIcon, MailIcon, MapPinIcon, SparklesIcon } from 'lucide-react'
import { Magnetic } from './magnetic'
import { usePrimaryCta } from '@/lib/cta'
import { useT } from '@/lib/i18n'
import { site } from '@/lib/site'
import { openBrief } from '@/lib/ui-events'

export function ContactSection() {
  const t = useT()
  const cta = usePrimaryCta()
  const hasBooking = !!site.bookingUrl

  return (
    <section id="contact" className="px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24"
        >
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Contact</h2>
            <p className="max-w-lg text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">
              {t({ fr: <>Parlons de <span className="text-accent">votre projet.</span></>, en: <>Let’s talk about <span className="text-accent">your project.</span></> })}
            </p>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              {t({
                fr: 'Décrivez votre contexte en quelques lignes, ou réservez directement un échange. Je réponds personnellement à chaque demande.',
                en: 'Describe your context in a few lines, or book a conversation directly. I personally answer every request.',
              })}
              {site.replyTime && ` ${t({ fr: `Réponse sous ${site.replyTime.fr}.`, en: `Reply within ${site.replyTime.en}.` })}`}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <a
                  {...cta.props}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-accent-foreground transition-[filter] hover:brightness-110"
                >
                  {cta.label}
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              {hasBooking && (
                <button
                  type="button"
                  onClick={() => openBrief()}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-medium text-accent transition-colors hover:bg-accent/10"
                >
                  <SparklesIcon className="h-4 w-4" />
                  {t({ fr: 'Préparer mon brief', en: 'Prepare my brief' })}
                </button>
              )}
            </div>
          </div>

          <div className="space-y-8 lg:pt-10">
            <div>
              <span className="text-sm text-muted-foreground">Email</span>
              <a href={`mailto:${site.email}`} className="mt-1 flex items-center gap-2 text-foreground transition-colors hover:text-accent">
                <MailIcon className="h-4 w-4 shrink-0" />
                {site.email}
              </a>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">LinkedIn</span>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-2 text-foreground transition-colors hover:text-accent"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0" />
                {site.founder}
              </a>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">{t({ fr: 'Localisation', en: 'Location' })}</span>
              <p className="mt-1 flex items-center gap-2 text-foreground">
                <MapPinIcon className="h-4 w-4 shrink-0" />
                {site.city}, France
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
