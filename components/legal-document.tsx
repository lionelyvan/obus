'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { CheckIcon, LockIcon, PrinterIcon, ShieldCheckIcon } from 'lucide-react'
import Link from 'next/link'
import { legal } from '@/lib/legal'
import { site } from '@/lib/site'
import { useLang, useLocalePath, type Lang } from '@/lib/i18n'
import { readCookies, readLedger } from '@/lib/security-audit'

/** A legal field that shows a graceful chip instead of a blank when unknown. */
function Field({ value, lang }: { value: string | null; lang: Lang }) {
  if (value) return <span className="text-foreground">{value}</span>
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-accent/50 bg-accent/10 px-2.5 py-0.5 text-[12px] font-medium text-accent">
      {lang === 'fr' ? 'En cours de déclaration' : 'Registration in progress'}
    </span>
  )
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border py-3.5 last:border-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
      <dt className="text-sm text-muted-foreground">{k}</dt>
      <dd className="text-[15px] leading-relaxed">{children}</dd>
    </div>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return <dl className="rounded-2xl border border-border bg-card/60 px-5 py-1 md:px-6">{children}</dl>
}

/** Verified live, on the reader's own device. */
function LiveProof({ lang }: { lang: Lang }) {
  const lp = useLocalePath()
  const [state, setState] = useState<{ cookies: number; third: number } | null>(null)
  useEffect(() => {
    const t = setTimeout(() => setState({ cookies: readCookies().length, third: readLedger().thirdParty.length }), 900)
    return () => clearTimeout(t)
  }, [])
  const ok = state && state.cookies === 0 && state.third === 0
  return (
    <Link
      href={lp('/security')}
      className="group mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm transition-colors hover:border-accent/50"
    >
      <span className="inline-flex items-center gap-2">
        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${ok ? 'bg-[#30D158]/20 text-[#30D158]' : 'bg-secondary text-muted-foreground'}`}>
          {state ? <CheckIcon className="h-3 w-3" strokeWidth={3} /> : <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" />}
        </span>
        <span className="text-foreground">
          {state
            ? lang === 'fr'
              ? `Vérifié à l’instant sur votre appareil : ${state.cookies} cookie${state.cookies > 1 ? 's' : ''}, ${state.third} connexion${state.third > 1 ? 's' : ''} tierce${state.third > 1 ? 's' : ''}`
              : `Verified just now on your device: ${state.cookies} cookies, ${state.third} third-party connections`
            : lang === 'fr' ? 'Vérification en cours…' : 'Checking…'}
        </span>
      </span>
      <span className="text-accent transition-transform group-hover:translate-x-0.5">{lang === 'fr' ? 'Voir l’audit complet →' : 'See the full audit →'}</span>
    </Link>
  )
}

interface Section {
  id: string
  title: Record<Lang, string>
  body: (lang: Lang) => React.ReactNode
}

const P = ({ children }: { children: React.ReactNode }) => <p className="text-[15px] leading-[1.75] text-muted-foreground">{children}</p>

const sections: Section[] = [
  {
    id: 'publisher',
    title: { fr: 'Éditeur du site', en: 'Publisher' },
    body: (l) => (
      <div className="space-y-5">
        <Card>
          <Row k={l === 'fr' ? 'Site' : 'Website'}>{legal.siteName} — {legal.domain}</Row>
          <Row k={l === 'fr' ? 'Éditeur' : 'Publisher'}>{legal.publisher}</Row>
          <Row k={l === 'fr' ? 'Statut juridique' : 'Legal status'}><Field value={legal.legalStatus} lang={l} /></Row>
          <Row k="SIRET"><Field value={legal.siret} lang={l} /></Row>
          <Row k={l === 'fr' ? 'TVA intracommunautaire' : 'VAT number'}>
            {legal.vat ?? <span className="text-muted-foreground">{l === 'fr' ? 'Non applicable à ce jour' : 'Not applicable at this time'}</span>}
          </Row>
          <Row k={l === 'fr' ? 'Adresse' : 'Address'}><Field value={legal.address} lang={l} /></Row>
          <Row k={l === 'fr' ? 'Téléphone' : 'Phone'}><Field value={legal.phone} lang={l} /></Row>
          <Row k="Email"><a href={`mailto:${legal.email}`} className="text-accent hover:underline">{legal.email}</a></Row>
          <Row k={l === 'fr' ? 'Directeur de la publication' : 'Publication director'}>{legal.publicationDirector}</Row>
        </Card>
        <P>
          {l === 'fr'
            ? 'Les informations d’immatriculation (statut, SIRET, adresse professionnelle) seront publiées ici dès la finalisation des démarches de déclaration de l’activité.'
            : 'Registration details (status, SIRET, business address) will be published here as soon as the activity declaration is completed.'}
        </P>
      </div>
    ),
  },
  {
    id: 'hosting',
    title: { fr: 'Hébergement', en: 'Hosting' },
    body: (l) => (
      <Card>
        <Row k={l === 'fr' ? 'Hébergeur' : 'Host'}>{legal.host.name}</Row>
        <Row k={l === 'fr' ? 'Adresse' : 'Address'}>{legal.host.address}</Row>
        <Row k={l === 'fr' ? 'Site web' : 'Website'}>
          <a href={legal.host.website} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">{legal.host.website.replace('https://', '')}</a>
        </Row>
        <Row k="Contact"><a href={`mailto:${legal.host.email}`} className="text-accent hover:underline">{legal.host.email}</a></Row>
      </Card>
    ),
  },
  {
    id: 'data',
    title: { fr: 'Données personnelles', en: 'Personal data' },
    body: (l) => (
      <div className="space-y-5">
        <P>
          {l === 'fr'
            ? `Le responsable du traitement est ${legal.publisher}. Ce site est conçu pour collecter le minimum : aucun compte, aucune base de données, aucun formulaire qui envoie des données à un serveur. Voici l’intégralité de ce qui peut être traité :`
            : `The data controller is ${legal.publisher}. This site is designed to collect the minimum: no accounts, no database, no form that posts data to a server. Here is everything that may be processed:`}
        </P>
        <div className="overflow-hidden rounded-2xl border border-border">
          {[
            {
              what: { fr: 'Les emails que vous m’envoyez (bouton Contact, brief de projet)', en: 'Emails you send me (Contact button, project brief)' },
              why: { fr: 'Répondre à votre demande, mesures précontractuelles. Base : intérêt légitime / mesures précontractuelles.', en: 'Answering your request, pre-contractual steps. Basis: legitimate interest / pre-contractual measures.' },
              where: { fr: `Ma messagerie (${site.mailProvider}). Conservation : jusqu’à 3 ans après le dernier échange.`, en: `My mailbox (${site.mailProvider}). Kept up to 3 years after the last exchange.` },
            },
            {
              what: { fr: 'Le brief de projet', en: 'The project brief' },
              why: { fr: 'Assemblé uniquement dans votre navigateur. Rien n’est transmis tant que vous n’envoyez pas l’email vous-même.', en: 'Assembled only in your browser. Nothing is transmitted until you send the email yourself.' },
              where: { fr: 'Votre appareil, jusqu’à la fermeture de la fenêtre.', en: 'Your device, until the window is closed.' },
            },
            {
              what: { fr: 'Préférence de thème (clair/sombre)', en: 'Theme preference (light/dark)' },
              why: { fr: 'Mémoriser votre choix d’affichage. La langue, elle, est portée par l’adresse de la page (/fr, /en) et n’est pas stockée.', en: 'Remember your display choice. The language is carried by the page address (/fr, /en) and is not stored.' },
              where: { fr: 'Stockage local de votre navigateur (clé « theme »). Jamais transmise.', en: 'Your browser’s local storage (key “theme”). Never transmitted.' },
            },
            {
              what: { fr: 'Mesure d’audience anonyme', en: 'Anonymous audience measurement' },
              why: { fr: 'Comprendre quelles pages sont consultées, via Vercel Web Analytics : sans cookie, sans suivi inter-sites, les visiteurs sont distingués par un hachage de la requête. Actif uniquement en production.', en: 'Understanding which pages are viewed, via Vercel Web Analytics: no cookies, no cross-site tracking, visitors are told apart by a hash of the request. Active in production only.' },
              where: { fr: 'Vercel Inc.', en: 'Vercel Inc.' },
            },
            {
              what: { fr: 'Journaux techniques d’hébergement', en: 'Hosting technical logs' },
              why: { fr: 'Sécurité et bon fonctionnement du service (adresse IP, navigateur, page demandée).', en: 'Security and service operation (IP address, browser, requested page).' },
              where: { fr: 'Hébergeur (Vercel). Durée selon la politique de l’hébergeur.', en: 'Host (Vercel). Duration per the host’s policy.' },
            },
          ].map((r, i) => (
            <div key={i} className="grid gap-2 border-b border-border bg-card/60 px-5 py-4 last:border-0 md:grid-cols-[1fr_1.4fr_1fr] md:gap-6">
              <p className="text-[15px] font-medium text-foreground">{r.what[l]}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.why[l]}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.where[l]}</p>
            </div>
          ))}
        </div>
        <P>
          {l === 'fr'
            ? 'Certains prestataires (hébergeur, messagerie) sont situés hors de l’Union européenne ; les transferts éventuels sont encadrés par les garanties que ces prestataires mettent en place. Les données ne sont ni vendues, ni louées, ni utilisées à des fins publicitaires.'
            : 'Some providers (host, email) are located outside the European Union; any transfers are covered by the safeguards those providers put in place. Data is never sold, rented, or used for advertising.'}
        </P>
      </div>
    ),
  },
  {
    id: 'cookies',
    title: { fr: 'Cookies et traceurs', en: 'Cookies & trackers' },
    body: (l) => (
      <div>
        <P>
          {l === 'fr'
            ? 'Ce site ne dépose aucun cookie et n’intègre aucun traceur tiers (publicité, réseaux sociaux, empreinte numérique). Il n’y a donc pas de bannière de consentement : il n’y a rien à accepter. Cette affirmation n’est pas une promesse : elle se vérifie en direct.'
            : 'This site sets no cookies and embeds no third-party trackers (advertising, social, fingerprinting). That is why there is no consent banner: there is nothing to consent to. This is not a promise — you can verify it live.'}
        </P>
        <LiveProof lang={l} />
      </div>
    ),
  },
  {
    id: 'rights',
    title: { fr: 'Vos droits', en: 'Your rights' },
    body: (l) => (
      <div className="space-y-4">
        <P>
          {l === 'fr'
            ? 'Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité sur vos données. Pour l’exercer, écrivez-moi :'
            : 'Under the GDPR you have the right to access, rectify, erase, restrict, object to and port your data. To exercise them, write to me:'}
        </P>
        <a href={`mailto:${legal.dpoEmail}`} className="inline-flex rounded-full border border-border px-4 py-2 text-sm text-accent transition-colors hover:bg-secondary">{legal.dpoEmail}</a>
        <P>
          {l === 'fr'
            ? 'Si vous estimez, après m’avoir contacté, que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).'
            : 'If, after contacting me, you believe your rights are not respected, you may lodge a complaint with the CNIL, the French data protection authority (cnil.fr).'}
        </P>
      </div>
    ),
  },
  {
    id: 'ip',
    title: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
    body: (l) => (
      <P>
        {l === 'fr'
          ? `Le design, les textes et le code de ce site sont la propriété de ${legal.publisher}, sauf mention contraire. Les noms, logos et visuels des projets présentés appartiennent à leurs titulaires respectifs. Toute reproduction sans autorisation écrite est interdite.`
          : `The design, copy and code of this site belong to ${legal.publisher}, unless stated otherwise. Names, logos and visuals of the projects shown belong to their respective owners. No reproduction without written permission.`}
      </P>
    ),
  },
  {
    id: 'liability',
    title: { fr: 'Responsabilité et liens externes', en: 'Liability & external links' },
    body: (l) => (
      <P>
        {l === 'fr'
          ? 'Je m’efforce de fournir des informations exactes et à jour, sans pouvoir en garantir l’exhaustivité. Le site renvoie vers des sites tiers (projets, réseaux professionnels) dont je ne contrôle pas le contenu ni les pratiques de confidentialité.'
          : 'I strive to provide accurate, up-to-date information but cannot guarantee it is exhaustive. The site links to third-party sites (projects, professional networks) whose content and privacy practices I do not control.'}
      </P>
    ),
  },
  {
    id: 'law',
    title: { fr: 'Droit applicable', en: 'Governing law' },
    body: (l) => (
      <P>
        {l === 'fr'
          ? 'Le présent site et ses mentions légales sont soumis au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français compétents seront seuls compétents.'
          : 'This site and its legal notices are governed by French law. In case of dispute, and failing an amicable settlement, the competent French courts have exclusive jurisdiction.'}
      </P>
    ),
  },
]

export function LegalDocument() {
  const { lang } = useLang()
  const [active, setActive] = useState(sections[0].id)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const date = new Date(legal.updated).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-14 z-50 h-[2px] origin-left bg-accent" />

      <header className="relative overflow-hidden px-6 pb-14 pt-32 md:px-10 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{lang === 'fr' ? 'Mis à jour le' : 'Last updated'} {date}</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => window.print()} aria-label="Print" className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <PrinterIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
            {lang === 'fr' ? <>Mentions légales <span className="text-accent">&amp; confidentialité.</span></> : <>Legal notice <span className="text-accent">&amp; privacy.</span></>}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {lang === 'fr'
              ? 'Écrit pour être lu. Le principe : collecter le moins possible, et vous laisser le vérifier.'
              : 'Written to be read. The principle: collect as little as possible, and let you check.'}
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheckIcon, t: lang === 'fr' ? 'Aucun cookie' : 'No cookies', d: lang === 'fr' ? 'Vérifiable en direct' : 'Verifiable live', live: true },
              { icon: ShieldCheckIcon, t: lang === 'fr' ? 'Aucun traceur tiers' : 'No third-party trackers', d: lang === 'fr' ? 'Vérifiable en direct' : 'Verifiable live', live: true },
              { icon: LockIcon, t: lang === 'fr' ? 'Aucune revente de données' : 'No data resale', d: lang === 'fr' ? 'Engagement' : 'Commitment', live: false },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-border bg-card/60 p-5">
                <c.icon className="h-5 w-5 text-accent" strokeWidth={1.6} />
                <p className="mt-4 text-base font-medium">{c.t}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-28 md:px-10 lg:grid-cols-[14rem_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Contents" className="sticky top-28">
            <ul className="relative space-y-1 border-l border-border">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`relative -ml-px block border-l-2 py-1.5 pl-4 text-[13px] transition-colors ${active === s.id ? 'border-accent text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                  >
                    {s.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="space-y-20">
          {sections.map((s, i) => (
            <motion.section
              key={s.id}
              id={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28"
            >
              <p className="mb-2 text-sm tabular-nums text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">{s.title[lang]}</h2>
              {s.body(lang)}
            </motion.section>
          ))}
        </main>
      </div>
    </div>
  )
}
