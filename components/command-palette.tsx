'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CopyIcon,
  CornerDownLeftIcon,
  LayersIcon,
  LinkedinIcon,
  MailIcon,
  MoonIcon,
  PhoneCallIcon,
  RouteIcon,
  SparklesIcon,
  TwitterIcon,
  UserIcon,
  HelpCircleIcon,
  ShieldCheckIcon,
  ScaleIcon,
  CheckIcon,
} from 'lucide-react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { featuredProjects as projects, localize } from '@/lib/projects'
import { CONTACT_EMAIL, OPEN_PALETTE, openBrief } from '@/lib/ui-events'
import { site } from '@/lib/site'
import { useThemeSwitch } from './theme-toggle'
import { useLang, useLocalePath } from '@/lib/i18n'

const sections = [
  { id: 'offers', label: 'Offers', fr: 'Offres', icon: LayersIcon },
  { id: 'work', label: 'Selected projects', fr: 'Projets sélectionnés', icon: BriefcaseIcon },
  { id: 'process', label: 'Process', fr: 'Méthode', icon: RouteIcon },
  { id: 'why', label: 'Why OBUS', fr: 'Pourquoi OBUS', icon: UserIcon },
  { id: 'faq', label: 'FAQ', fr: 'FAQ', icon: HelpCircleIcon },
  { id: 'contact', label: 'Contact', fr: 'Contact', icon: PhoneCallIcon },
]

const links = [{ label: 'LinkedIn', href: site.linkedin, icon: LinkedinIcon }]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toggle, isDark } = useThemeSwitch()
  const { lang } = useLang()
  const lp = useLocalePath()
  const fr = lang === 'fr'

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_PALETTE, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_PALETTE, onOpen)
    }
  }, [])

  const run = useCallback((fn: () => void) => {
    setOpen(false)
    // let the dialog close before scrolling / opening another overlay
    window.setTimeout(fn, 140)
  }, [])

  const goTo = (id: string) =>
    run(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.location.href = lp(`/#${id}`)
    })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => {
        setCopied(false)
        setOpen(false)
      }, 900)
    } catch {
      run(() => (window.location.href = `mailto:${CONTACT_EMAIL}`))
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title={fr ? 'Palette de commandes' : 'Command palette'}
      description={fr ? 'Accédez à une section, ouvrez un projet ou lancez un brief.' : 'Jump to a section, open a project, or start a brief.'}
      showCloseButton={false}
      className="sm:max-w-xl rounded-2xl"
    >
      <CommandInput placeholder={fr ? 'Rechercher une section, un projet, une action…' : 'Search sections, projects, actions…'} />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty>{fr ? 'Aucun résultat.' : 'No result.'}</CommandEmpty>

        <CommandGroup heading={fr ? 'Actions' : 'Actions'}>
          <CommandItem value="start a project brief démarrer lancer brief projet" onSelect={() => run(() => openBrief())}>
            <SparklesIcon />
            {fr ? 'Préparer un brief de projet' : 'Prepare a project brief'}
          </CommandItem>
          <CommandItem value="copy email address copier adresse" onSelect={copyEmail}>
            {copied ? <CheckIcon className="text-[#30D158]" /> : <CopyIcon />}
            {copied ? (fr ? 'Copié' : 'Copied') : `${fr ? 'Copier l’email' : 'Copy email'} — ${CONTACT_EMAIL}`}
          </CommandItem>
          <CommandItem value="send an email mail envoyer écrire" onSelect={() => run(() => (window.location.href = `mailto:${CONTACT_EMAIL}`))}>
            <MailIcon />
            {fr ? 'Envoyer un email' : 'Send an email'}
          </CommandItem>
          <CommandItem value="toggle theme dark light thème sombre clair" onSelect={() => run(() => toggle())}>
            <MoonIcon />
            {fr ? `Passer au thème ${isDark ? 'clair' : 'sombre'}` : `Switch to ${isDark ? 'light' : 'dark'} theme`}
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={fr ? 'Aller à' : 'Go to'}>
          {sections.map(({ id, label, icon: Icon }) => (
            <CommandItem key={id} value={`go to ${label} ${sections.find((x) => x.id === id)!.fr}`} onSelect={() => goTo(id)}>
              <Icon />
              {fr ? sections.find((s) => s.id === id)!.fr : label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={fr ? 'Projets' : 'Projects'}>
          {projects.map((raw) => {
            const p = localize(raw, lang)
            return (
            <CommandItem
              key={p.title}
              value={`project ${p.title} ${p.industry}`}
              onSelect={() => run(() => window.open(p.url, '_blank', 'noopener,noreferrer'))}
            >
              <ArrowUpRightIcon />
              {p.title}
              {p.industry && (
                <span className="ml-auto truncate pl-4 text-xs text-muted-foreground">{p.industry}</span>
              )}
            </CommandItem>
            )
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={fr ? 'Confiance' : 'Trust'}>
          <CommandItem value="security live audit trust center" onSelect={() => run(() => (window.location.href = lp('/security')))}>
            <ShieldCheckIcon />
            {fr ? 'Sécurité — audit en direct' : 'Security — live audit'}
          </CommandItem>
          <CommandItem value="legal notice privacy mentions légales confidentialité" onSelect={() => run(() => (window.location.href = lp('/legal')))}>
            <ScaleIcon />
            {fr ? 'Mentions légales & confidentialité' : 'Legal & privacy'}
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={fr ? 'Ailleurs' : 'Elsewhere'}>
          {links.map(({ label, href, icon: Icon }) => (
            <CommandItem
              key={label}
              value={`open ${label}`}
              onSelect={() => run(() => window.open(href, '_blank', 'noopener,noreferrer'))}
            >
              <Icon />
              {label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>

      <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
        <span>OBUS</span>
        <span className="flex items-center gap-1.5">
          <CornerDownLeftIcon className="h-3 w-3" /> {fr ? 'valider · échap pour fermer' : 'select · esc close'}
        </span>
      </div>
    </CommandDialog>
  )
}
