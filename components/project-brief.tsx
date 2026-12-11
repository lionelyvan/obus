'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  GlobeIcon,
  LayoutTemplateIcon,
  MailIcon,
  SparklesIcon,
  type LucideIcon,
} from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CONTACT_EMAIL, OPEN_BRIEF } from '@/lib/ui-events'
import { useLang } from '@/lib/i18n'

type Bi = { en: string; fr: string }

const types: { id: string; label: Bi; hint: Bi; icon: LucideIcon }[] = [
  { id: 'Conversion website', label: { en: 'Conversion website', fr: 'Site de conversion' }, hint: { en: 'Build trust, generate enquiries', fr: 'Inspirer confiance, générer des demandes' }, icon: GlobeIcon },
  { id: 'Launch landing page', label: { en: 'Launch landing page', fr: 'Landing page de lancement' }, hint: { en: 'One offer, one call to action', fr: 'Une offre, un appel à l’action' }, icon: LayoutTemplateIcon },
  { id: 'Custom web product', label: { en: 'Custom web product', fr: 'Produit web sur mesure' }, hint: { en: 'Digitise a service or process', fr: 'Digitaliser un service ou un processus' }, icon: CodeIcon },
  { id: 'Not sure yet', label: { en: 'Not sure yet', fr: 'Je ne sais pas encore' }, hint: { en: 'We figure it out together', fr: 'Nous le définissons ensemble' }, icon: SparklesIcon },
]
const features: Bi[] = [
  { en: 'User accounts & login', fr: 'Comptes utilisateurs & connexion' },
  { en: 'Payments (Stripe)', fr: 'Paiements (Stripe)' },
  { en: 'Admin dashboard', fr: 'Tableau de bord admin' },
  { en: 'CMS / blog', fr: 'CMS / blog' },
  { en: 'AI assistant / automation', fr: 'Assistant IA / automatisation' },
  { en: 'Multi-language', fr: 'Multilingue' },
  { en: 'Animations & motion', fr: 'Animations & motion' },
  { en: 'SEO & analytics', fr: 'SEO & analytics' },
  { en: 'Third-party integrations', fr: 'Intégrations tierces' },
]

const timelines: Bi[] = [
  { en: 'As soon as possible', fr: 'Dès que possible' },
  { en: 'Within a month', fr: 'Sous un mois' },
  { en: 'In 2–3 months', fr: 'Dans 2 à 3 mois' },
  { en: "I'm flexible", fr: 'Je suis flexible' },
]
const budgets: Bi[] = [
  { en: 'Under €2k', fr: 'Moins de 2 k€' },
  { en: '€2k – €5k', fr: '2 k€ – 5 k€' },
  { en: '€5k – €10k', fr: '5 k€ – 10 k€' },
  { en: '€10k +', fr: '10 k€ +' },
  { en: 'Not sure yet', fr: 'Je ne sais pas encore' },
]

const STEPS: Bi[] = [
  { en: 'Project', fr: 'Projet' },
  { en: 'Scope', fr: 'Périmètre' },
  { en: 'Timing', fr: 'Délai' },
  { en: 'You', fr: 'Vous' },
  { en: 'Review', fr: 'Récap' },
]

interface Brief {
  type: string
  features: string[]
  timeline: string
  budget: string
  name: string
  email: string
  company: string
  notes: string
}

const empty: Brief = { type: '', features: [], timeline: '', budget: '', name: '', email: '', company: '', notes: '' }

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

function Choice({
  selected,
  onClick,
  children,
  className = '',
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200 active:scale-[0.98] ${
        selected
          ? 'border-accent bg-accent/10 text-foreground shadow-[0_0_0_1px_var(--accent)]'
          : 'border-border bg-secondary/40 text-muted-foreground hover:border-foreground/30 hover:text-foreground'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function ProjectBrief() {
  const { lang } = useLang()
  const fr = lang === 'fr'
  const L = (b: Bi) => b[lang]
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [brief, setBrief] = useState<Brief>(empty)
  const [dir, setDir] = useState(1)
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onOpen = (e: Event) => {
      const type = (e as CustomEvent<{ type?: string }>).detail?.type
      if (type && types.some((x) => x.id === type)) {
        setBrief((b) => ({ ...b, type }))
        setStep(1)
      } else {
        setStep(0)
      }
      setOpen(true)
    }
    window.addEventListener(OPEN_BRIEF, onOpen)
    return () => window.removeEventListener(OPEN_BRIEF, onOpen)
  }, [])

  const set = <K extends keyof Brief>(key: K, value: Brief[K]) => setBrief((b) => ({ ...b, [key]: value }))
  const toggleFeature = (f: string) =>
    set('features', brief.features.includes(f) ? brief.features.filter((x) => x !== f) : [...brief.features, f])

  const canNext = [
    !!brief.type,
    true,
    !!brief.timeline,
    brief.name.trim().length > 1 && emailOk(brief.email),
    true,
  ][step]

  const go = (next: number) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
  }

  const scope = brief.features.length <= 2 ? 0 : brief.features.length <= 5 ? 1 : 2
  const scopeLabel = (fr ? ['Ciblée', 'Conséquente', 'Ambitieuse'] : ['Focused', 'Substantial', 'Ambitious'])[scope]

  const text = useMemo(() => {
    const pick = (list: Bi[], id: string) => {
      const f = list.find((x) => x.en === id)
      return f ? f[lang] : id
    }
    const typeLabel = types.find((t) => t.id === brief.type)?.label[lang] ?? brief.type
    const feats = brief.features.map((f) => pick(features, f))
    const lines = fr
      ? [
          'Bonjour Lionel,',
          '',
          'Je souhaite démarrer un projet avec OBUS. Voici mon brief :',
          '',
          `• Projet : ${typeLabel || '—'}`,
          `• Fonctionnalités : ${feats.length ? feats.join(', ') : 'À définir ensemble'}`,
          `• Délai : ${brief.timeline ? pick(timelines, brief.timeline) : '—'}`,
          `• Budget : ${brief.budget ? pick(budgets, brief.budget) : 'Non précisé'}`,
          brief.company.trim() ? `• Entreprise : ${brief.company.trim()}` : '',
          brief.notes.trim() ? `\nNotes :\n${brief.notes.trim()}` : '',
          '',
          `${brief.name.trim()}`,
          `${brief.email.trim()}`,
        ]
      : [
          'Hi Lionel,',
          '',
          "I'd like to start a project with OBUS. Here is my brief:",
          '',
          `• Project: ${typeLabel || '—'}`,
          `• Features: ${feats.length ? feats.join(', ') : 'To be defined together'}`,
          `• Timeline: ${brief.timeline ? pick(timelines, brief.timeline) : '—'}`,
          `• Budget: ${brief.budget ? pick(budgets, brief.budget) : 'Not specified'}`,
          brief.company.trim() ? `• Company: ${brief.company.trim()}` : '',
          brief.notes.trim() ? `\nNotes:\n${brief.notes.trim()}` : '',
          '',
          `${brief.name.trim()}`,
          `${brief.email.trim()}`,
        ]
    return lines.filter((l, i) => l !== '' || lines[i - 1] !== '').join('\n')
  }, [brief, lang, fr])

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `${fr ? 'Brief de projet' : 'Project brief'} — ${types.find((t) => t.id === brief.type)?.label[lang] ?? (fr ? 'Nouveau projet' : 'New project')} — ${brief.name.trim()}`,
  )}&body=${encodeURIComponent(text)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const onOpenChange = (v: boolean) => {
    setOpen(v)
    if (!v) {
      // reset after the close animation
      window.setTimeout(() => {
        setStep(0)
        setSent(false)
        setCopied(false)
      }, 250)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-2xl">
        <DialogTitle className="sr-only">{fr ? 'Brief de projet' : 'Project brief'}</DialogTitle>
        <DialogDescription className="sr-only">
          {fr ? 'Répondez à quelques questions et envoyez un brief prêt à lire à OBUS.' : 'Answer a few questions and send a ready-to-read brief to OBUS.'}
        </DialogDescription>

        {/* Progress */}
        <div className="border-b border-border px-6 pb-4 pt-6 md:px-8">
          <div className="mb-3 flex items-center justify-between pr-7 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{fr ? 'Lancez votre projet' : 'Start your project'}</span>
            <span className="tabular-nums">
              {step + 1} / {STEPS.length} · {L(STEPS[step])}
            </span>
          </div>
          <div className="h-[3px] overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={false}
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="relative max-h-[58vh] min-h-[22rem] overflow-y-auto px-6 py-6 md:px-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -28 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{fr ? 'Que construisons-nous ?' : 'What are we building?'}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{fr ? 'Choisissez la proposition la plus proche — nous l’affinerons ensemble.' : 'Pick the closest match — we refine it together later.'}</p>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {types.map(({ id, label, hint, icon: Icon }) => (
                      <Choice key={id} selected={brief.type === id} onClick={() => set('type', id)}>
                        <Icon className="mb-3 h-5 w-5 text-accent" strokeWidth={1.6} />
                        <span className="block font-medium text-foreground">{L(label)}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{L(hint)}</span>
                      </Choice>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{fr ? 'Que doit-il faire ?' : 'What does it need to do?'}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{fr ? 'Sélectionnez tout ce qui s’applique — ou passez si vous hésitez.' : 'Select everything that applies — or skip if you\'re not sure.'}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {features.map((f) => (
                      <Choice
                        key={f.en}
                        selected={brief.features.includes(f.en)}
                        onClick={() => toggleFeature(f.en)}
                        className="rounded-full py-2"
                      >
                        <span className="flex items-center gap-1.5">
                          {brief.features.includes(f.en) && <CheckIcon className="h-3.5 w-3.5 text-accent" />}
                          {L(f)}
                        </span>
                      </Choice>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground">{fr ? 'Pour quand en avez-vous besoin ?' : 'When do you need it?'}</h3>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {timelines.map((t) => (
                        <Choice key={t.en} selected={brief.timeline === t.en} onClick={() => set('timeline', t.en)}>
                          {L(t)}
                        </Choice>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      {fr ? 'Budget' : 'Budget range'} <span className="font-normal text-muted-foreground">— {fr ? 'facultatif' : 'optional'}</span>
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {budgets.map((b) => (
                        <Choice
                          key={b.en}
                          selected={brief.budget === b.en}
                          onClick={() => set('budget', brief.budget === b.en ? '' : b.en)}
                          className="rounded-full py-2"
                        >
                          {L(b)}
                        </Choice>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{fr ? 'À qui devons-nous répondre ?' : 'Who should we answer?'}</h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-sm">
                      <span className="text-muted-foreground">{fr ? 'Nom *' : 'Name *'}</span>
                      <Input value={brief.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className="h-11 rounded-xl" />
                    </label>
                    <label className="space-y-1.5 text-sm">
                      <span className="text-muted-foreground">Email *</span>
                      <Input
                        type="email"
                        value={brief.email}
                        onChange={(e) => set('email', e.target.value)}
                        autoComplete="email"
                        aria-invalid={brief.email.length > 3 && !emailOk(brief.email)}
                        className="h-11 rounded-xl"
                      />
                    </label>
                    <label className="space-y-1.5 text-sm sm:col-span-2">
                      <span className="text-muted-foreground">{fr ? 'Entreprise' : 'Company'}</span>
                      <Input value={brief.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" className="h-11 rounded-xl" />
                    </label>
                    <label className="space-y-1.5 text-sm sm:col-span-2">
                      <span className="text-muted-foreground">{fr ? 'Autre chose à nous dire ?' : 'Anything else we should know?'}</span>
                      <Textarea value={brief.notes} onChange={(e) => set('notes', e.target.value)} rows={4} className="rounded-xl" />
                    </label>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{fr ? 'Votre brief' : 'Your brief'}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {fr ? 'Prêt à envoyer. Le périmètre final et le devis viennent après un appel découverte.' : 'Ready to send. The final scope and quote come after a discovery call.'}
                  </p>

                  <div className="mt-5 flex items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className={`h-8 w-3 rounded-full transition-colors ${i <= scope ? 'bg-accent' : 'bg-border'}`}
                        />
                      ))}
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{fr ? 'Ampleur indicative' : 'Indicative scope'} : {scopeLabel}</p>
                      <p className="text-xs text-muted-foreground">
                        {fr
                          ? `D’après ${brief.features.length} fonctionnalité${brief.features.length > 1 ? 's' : ''} sélectionnée${brief.features.length > 1 ? 's' : ''} — ce n’est pas un devis.`
                          : `Based on ${brief.features.length} selected feature${brief.features.length === 1 ? '' : 's'} — not a quote.`}
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-secondary/40 p-4 font-sans text-[13px] leading-relaxed text-muted-foreground">
                    {text}
                  </pre>

                  {sent && (
                    <p className="mt-4 rounded-xl bg-accent/10 px-4 py-3 text-sm text-foreground">
                      {fr ? 'Votre application mail devrait s’être ouverte. Sinon, utilisez « Copier le brief » et envoyez-le à' : 'Your email app should have opened. If nothing happened, use “Copy brief” and send it to'}{' '}
                      <span className="font-medium">{CONTACT_EMAIL}</span>.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-border px-6 py-4 md:px-8">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowLeftIcon className="h-4 w-4" /> {fr ? 'Retour' : 'Back'}
          </button>

          {step < STEPS.length - 1 ? (
            <div className="flex items-center gap-2">
              {step === 1 && (
                <button
                  type="button"
                  onClick={() => go(2)}
                  className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {fr ? 'Passer' : 'Skip'}
                </button>
              )}
              <button
                type="button"
                disabled={!canNext}
                onClick={() => go(step + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-[filter,opacity] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {fr ? 'Continuer' : 'Continue'} <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
              >
                {copied ? <CheckIcon className="h-4 w-4 text-[#30D158]" /> : <CopyIcon className="h-4 w-4" />}
                {copied ? (fr ? 'Copié' : 'Copied') : fr ? 'Copier le brief' : 'Copy brief'}
              </button>
              <a
                href={mailto}
                onClick={() => setSent(true)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-[filter] hover:brightness-110"
              >
                <MailIcon className="h-4 w-4" /> {fr ? 'Envoyer le brief' : 'Send brief'}
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
