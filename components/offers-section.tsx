'use client'

import { motion } from 'framer-motion'
import { ArrowRightIcon, CheckIcon, ClockIcon, LayoutTemplateIcon, CodeIcon, GlobeIcon, SparklesIcon, type LucideIcon } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { site } from '@/lib/site'
import { BRIEF_TYPE, openBrief } from '@/lib/ui-events'

type Bi = { fr: string; en: string }

interface Offer {
  id: string
  icon: LucideIcon
  featured?: boolean
  title: Bi
  forWho: Bi
  problem: Bi
  deliverables: Bi[]
  result: Bi
  ideal: Bi
  cta: Bi
  briefType: string
  price: Bi | null
  delay: Bi | null
}

const offers: Offer[] = [
  {
    id: 'site',
    icon: GlobeIcon,
    featured: true,
    title: { fr: 'Site de conversion', en: 'Conversion website' },
    forWho: { fr: 'Entreprises de services et fondateurs dont le site doit rassurer et générer des demandes.', en: 'Service businesses and founders whose website must reassure and generate enquiries.' },
    problem: { fr: 'Un site flou, daté ou lent qui ne rassure pas.', en: 'A website that is unclear, dated or slow — and doesn’t reassure.' },
    deliverables: [
      { fr: 'Cadrage du message et de la structure', en: 'Message and structure scoping' },
      { fr: 'Design sur mesure, mobile et ordinateur', en: 'Custom design, mobile and desktop' },
      { fr: 'Développement', en: 'Development' },
      { fr: 'Formulaire de contact ou prise de rendez-vous', en: 'Contact form or appointment booking' },
      { fr: 'Bases du référencement naturel', en: 'SEO fundamentals' },
      { fr: 'Mise en ligne', en: 'Launch' },
    ],
    result: { fr: 'Un site clair qui présente votre offre, vos preuves et un chemin simple pour vous contacter.', en: 'A clear site presenting your offer, your proof and a simple path to contact you.' },
    ideal: { fr: 'Cabinets, consultants, studios, professions libérales.', en: 'Firms, consultants, studios, independent professionals.' },
    cta: { fr: 'Discuter de mon site', en: 'Discuss my website' },
    briefType: BRIEF_TYPE.site,
    price: site.prices.conversionSite,
    delay: site.delays.conversionSite,
  },
  {
    id: 'landing',
    icon: LayoutTemplateIcon,
    title: { fr: 'Landing page de lancement', en: 'Launch landing page' },
    forWho: { fr: 'Vous lancez une offre, une campagne ou un événement.', en: 'You are launching an offer, a campaign or an event.' },
    problem: { fr: 'Un message sans page dédiée pour le porter.', en: 'A message with no dedicated page to carry it.' },
    deliverables: [
      { fr: 'Message et structure de la page', en: 'Page message and structure' },
      { fr: 'Design sur mesure', en: 'Custom design' },
      { fr: 'Développement', en: 'Development' },
      { fr: 'Formulaire ou prise de rendez-vous', en: 'Form or appointment booking' },
      { fr: 'Mesure de base', en: 'Basic measurement' },
      { fr: 'Mise en ligne', en: 'Launch' },
    ],
    result: { fr: 'Une page qui présente une seule offre avec un seul appel à l’action.', en: 'A page that presents one offer with one call to action.' },
    ideal: { fr: 'Lancements, campagnes, prise de rendez-vous.', en: 'Launches, campaigns, appointment booking.' },
    cta: { fr: 'Lancer ma page', en: 'Launch my page' },
    briefType: BRIEF_TYPE.landing,
    price: site.prices.launchPage,
    delay: site.delays.launchPage,
  },
  {
    id: 'product',
    icon: CodeIcon,
    title: { fr: 'Produit web sur mesure', en: 'Custom web product' },
    forWho: { fr: 'Fondateurs et entreprises qui veulent digitaliser un service ou un processus.', en: 'Founders and businesses who want to digitise a service or a process.' },
    problem: { fr: 'Des outils bricolés, des tableurs qui ne suivent plus.', en: 'Patched-together tools, spreadsheets that no longer keep up.' },
    deliverables: [
      { fr: 'Cadrage fonctionnel', en: 'Functional scoping' },
      { fr: 'Design d’interface', en: 'Interface design' },
      { fr: 'Développement', en: 'Development' },
      { fr: 'Mise en production', en: 'Production launch' },
      { fr: 'Documentation', en: 'Documentation' },
    ],
    result: { fr: 'Un produit utilisable par vos équipes ou vos clients, prêt à évoluer.', en: 'A product your teams or customers can use, ready to evolve.' },
    ideal: { fr: 'MVP, outils métier, espaces clients.', en: 'MVPs, internal tools, client portals.' },
    cta: { fr: 'Parler de mon produit', en: 'Talk about my product' },
    briefType: BRIEF_TYPE.product,
    price: site.prices.customProduct,
    delay: site.delays.customProduct,
  },
]

const aiCases: Bi[] = [
  { fr: 'Qualification de demandes', en: 'Enquiry qualification' },
  { fr: 'Assistant client', en: 'Customer assistant' },
  { fr: 'Automatisation d’un processus', en: 'Process automation' },
  { fr: 'Recherche interne', en: 'Internal search' },
  { fr: 'Génération de contenu', en: 'Content generation' },
  { fr: 'Intégration à un produit existant', en: 'Integration into an existing product' },
]

export function OffersSection() {
  const t = useT()
  return (
    <section id="offers" className="px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-14 max-w-3xl">
          <h2 className="mb-5 text-sm uppercase tracking-wider text-muted-foreground">{t({ fr: 'Offres', en: 'Offers' })}</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Trois façons de <span className="text-accent">travailler ensemble.</span></>, en: <>Three ways to <span className="text-accent">work together.</span></> })}
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {offers.map((o, i) => (
            <motion.article
              key={o.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                o.featured ? 'border-accent/60 bg-accent/[0.05] shadow-[0_0_0_1px_var(--accent)]' : 'border-border bg-card/60'
              }`}
            >
              {o.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent-foreground">
                  {t({ fr: 'Format principal', en: 'Core format' })}
                </span>
              )}
              <o.icon className="mb-6 h-7 w-7 text-accent" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold tracking-tight">{t(o.title)}</h3>

              {(o.price || o.delay) && (
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {o.price && (
                    <span className="rounded-full bg-secondary px-3 py-1 text-foreground">
                      {t({ fr: `À partir de ${o.price.fr}`, en: `From ${o.price.en}` })}
                    </span>
                  )}
                  {o.delay && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-foreground">
                      <ClockIcon className="h-3 w-3" /> {t(o.delay)}
                    </span>
                  )}
                </div>
              )}

              <dl className="mt-6 space-y-5 text-[15px]">
                <div>
                  <dt className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">{t({ fr: 'Pour qui', en: 'Who it’s for' })}</dt>
                  <dd className="leading-relaxed text-foreground">{t(o.forWho)}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">{t({ fr: 'Problème résolu', en: 'Problem solved' })}</dt>
                  <dd className="leading-relaxed text-foreground">{t(o.problem)}</dd>
                </div>
                <div>
                  <dt className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">{t({ fr: 'Livrables', en: 'Deliverables' })}</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {o.deliverables.map((d) => (
                        <li key={d.en} className="flex items-start gap-2 text-muted-foreground">
                          <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2.4} />
                          {t(d)}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">{t({ fr: 'Résultat attendu', en: 'Expected outcome' })}</dt>
                  <dd className="leading-relaxed text-foreground">{t(o.result)}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">{t({ fr: 'Idéal pour', en: 'Ideal for' })}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{t(o.ideal)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => openBrief(o.briefType)}
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[filter,background-color] ${
                  o.featured ? 'bg-accent text-accent-foreground hover:brightness-110' : 'border border-border text-foreground hover:bg-secondary'
                }`}
              >
                {t(o.cta)}
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </motion.article>
          ))}
        </div>

        {/* AI is a module applied to a use case — never a standalone product */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-5 rounded-3xl border border-dashed border-border p-8 md:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <SparklesIcon className="mb-4 h-6 w-6 text-accent" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold tracking-tight">{t({ fr: 'Un module IA, quand il sert un vrai besoin.', en: 'An AI module, when it serves a real need.' })}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                {t({
                  fr: 'L’IA n’est pas une offre à part : je l’ajoute à un site ou à un produit quand elle résout un problème précis, et pas avant.',
                  en: 'AI isn’t a separate offer: I add it to a website or a product when it solves a specific problem — and not before.',
                })}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {aiCases.map((c) => (
                <li key={c.en} className="rounded-full bg-secondary px-4 py-2 text-sm text-foreground">
                  {t(c)}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
