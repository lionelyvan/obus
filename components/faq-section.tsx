'use client'

import { motion } from 'framer-motion'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useT } from '@/lib/i18n'
import { site } from '@/lib/site'

type Bi = { fr: string; en: string }

/** One "label: value" line per filled-in entry, in both languages. */
const list = (rows: [Bi, Bi | null][], prefix: Bi = { fr: '', en: '' }) =>
  rows
    .filter(([, v]) => v)
    .map(([label, v]) => ({ fr: `${label.fr} : ${prefix.fr}${v!.fr}`, en: `${label.en}: ${prefix.en}${v!.en}` }))

const OFFER_NAMES = {
  site: { fr: 'Site de conversion', en: 'Conversion website' },
  landing: { fr: 'Landing page de lancement', en: 'Launch landing page' },
  product: { fr: 'Produit web sur mesure', en: 'Custom web product' },
}

function buildFaq(): { q: Bi; a: Bi; extra?: Bi[] }[] {
  const priced = list(
    [[OFFER_NAMES.site, site.prices.conversionSite], [OFFER_NAMES.landing, site.prices.launchPage], [OFFER_NAMES.product, site.prices.customProduct]],
    { fr: 'à partir de ', en: 'from ' },
  )
  const delayed = list(
    [[OFFER_NAMES.site, site.delays.conversionSite], [OFFER_NAMES.landing, site.delays.launchPage], [OFFER_NAMES.product, site.delays.customProduct]],
  )

  return [
    {
      q: { fr: 'Combien coûte un site ?', en: 'How much does a website cost?' },
      a: {
        fr: 'Le prix dépend du nombre de pages, des fonctionnalités et du niveau de design. Après l’appel de cadrage, vous recevez une proposition écrite avec le périmètre, le délai et le prix : rien n’est facturé sans votre accord.',
        en: 'The price depends on the number of pages, the features and the level of design. After the scoping call, you receive a written proposal with scope, timeline and price: nothing is billed without your approval.',
      },
      extra: priced,
    },
    {
      q: { fr: 'Combien de temps cela prend-il ?', en: 'How long does it take?' },
      a: {
        fr: 'Le délai dépend du périmètre et de la rapidité de vos retours et contenus. Il est indiqué par écrit dans la proposition, avant tout engagement.',
        en: 'The timeline depends on the scope and on how quickly you provide feedback and content. It is stated in writing in the proposal, before any commitment.',
      },
      extra: delayed,
    },
    {
      q: { fr: 'Comment se passe la collaboration ?', en: 'How does the collaboration work?' },
      a: {
        fr: 'En six étapes : cadrage, proposition, design validé avec vous, développement et tests, mise en ligne, puis un suivi optionnel. Le détail est dans la section Méthode.',
        en: 'In six steps: scoping, proposal, design approved with you, build and testing, launch, then optional support. The detail is in the Process section.',
      },
    },
    {
      q: { fr: 'De quoi avez-vous besoin de ma part ?', en: 'What do you need from me?' },
      a: {
        fr: 'Votre objectif, vos contenus et votre logo, des retours dans les délais convenus et un décideur identifié de votre côté.',
        en: 'Your goal, your content and logo, feedback within the agreed timeframes, and an identified decision-maker on your side.',
      },
    },
    {
      q: { fr: 'Combien de retours sont inclus ?', en: 'How many rounds of feedback are included?' },
      a: site.revisionRounds
        ? {
            fr: `${site.revisionRounds} tours de corrections sont inclus. Les demandes supplémentaires sont chiffrées avant d’être réalisées.`,
            en: `${site.revisionRounds} rounds of revisions are included. Additional requests are quoted before they are carried out.`,
          }
        : {
            fr: 'Le nombre de tours de corrections est précisé dans la proposition, pour que vous sachiez à l’avance ce qui est inclus.',
            en: 'The number of revision rounds is specified in the proposal, so you know in advance what is included.',
          },
    },
    {
      q: { fr: 'À qui appartiennent le site et le code ?', en: 'Who owns the website and the code?' },
      a: site.clientOwnsCode
        ? {
            fr: 'Le site et son code vous appartiennent une fois le paiement complet effectué.',
            en: 'The website and its code belong to you once payment is complete.',
          }
        : {
            fr: 'La propriété du site et du code est précisée dans la proposition écrite, avant le début du projet.',
            en: 'Ownership of the website and the code is specified in the written proposal, before the project starts.',
          },
    },
    {
      q: { fr: 'Proposez-vous de la maintenance ?', en: 'Do you offer maintenance?' },
      a: site.maintenance
        ? {
            fr: `Oui, en option : ${site.maintenance.fr}.`,
            en: `Yes, as an option: ${site.maintenance.en}.`,
          }
        : {
            fr: 'Oui, en option. La formule et le tarif sont précisés dans la proposition ; vous n’êtes jamais obligé de la prendre.',
            en: 'Yes, as an option. The plan and price are specified in the proposal; you are never required to take it.',
          },
    },
    {
      q: { fr: 'Pouvez-vous refondre mon site actuel ?', en: 'Can you redesign my current website?' },
      a: {
        fr: 'Oui. J’analyse l’existant, je garde ce qui fonctionne et je reconstruis le reste. Nous définissons ensemble comment préserver votre référencement et vos contenus importants.',
        en: 'Yes. I review what exists, keep what works and rebuild the rest. We decide together how to preserve your search ranking and your key content.',
      },
    },
    {
      q: { fr: 'Vous occupez-vous des textes ?', en: 'Do you handle the copy?' },
      a:
        site.copywritingIncluded === true
          ? { fr: 'Oui, la rédaction des textes est incluse.', en: 'Yes, writing the copy is included.' }
          : site.copywritingIncluded === false
            ? { fr: 'Vous fournissez les textes ; je vous aide à structurer le message pour qu’il soit clair et convaincant.', en: 'You provide the copy; I help you structure the message so it is clear and convincing.' }
            : { fr: 'Dans tous les cas, je vous aide à structurer votre message. Ce qui est inclus pour la rédaction est précisé dans la proposition.', en: 'In every case I help you structure your message. What is included for the writing is specified in the proposal.' },
    },
    {
      q: { fr: 'Qu’en est-il de la sécurité et de vos données ?', en: 'What about security and my data?' },
      a: {
        fr: 'Mes sites sont conçus avec des protections strictes et sans traceur tiers par défaut. Vous pouvez constater le principe sur la page Sécurité de ce site, qui s’audite en direct.',
        en: 'My sites are built with strict protections and no third-party trackers by default. You can see the principle on this site’s Security page, which audits itself live.',
      },
    },
  ]
}

export function FaqSection() {
  const t = useT()
  const faqs = buildFaq()
  return (
    <section id="faq" className="bg-card px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 md:mb-16">
          <h2 className="mb-4 text-sm uppercase tracking-wider text-muted-foreground">FAQ</h2>
          <p className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {t({ fr: <>Vos questions, <span className="text-accent">mes réponses.</span></>, en: <>Your questions, <span className="text-accent">my answers.</span></> })}
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q.en} value={`item-${i}`}>
              <AccordionTrigger className="py-6 text-left text-base text-foreground hover:no-underline md:text-lg">{t(f.q)}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>{t(f.a)}</p>
                {f.extra && f.extra.length > 0 && (
                  <ul className="mt-3 space-y-1 text-foreground">
                    {f.extra.map((e) => (
                      <li key={e.en}>• {t(e)}</li>
                    ))}
                  </ul>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
