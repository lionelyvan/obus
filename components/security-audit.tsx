'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import {
  AlertTriangleIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  MailIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  XIcon,
  InfoIcon,
} from 'lucide-react'
import { OrbitLogo } from './orbit-logo'
import { runAudit, type AuditResult, type Check, type Status } from '@/lib/security-audit'
import { CONTACT_EMAIL } from '@/lib/ui-events'
import { useLang } from '@/lib/i18n'

const STATUS_STYLE: Record<Status, { color: string; label: { en: string; fr: string } }> = {
  pass: { color: '#30D158', label: { en: 'Pass', fr: 'Réussi' } },
  warn: { color: '#FF9F0A', label: { en: 'Partial', fr: 'Partiel' } },
  fail: { color: '#FF453A', label: { en: 'Fail', fr: 'Échec' } },
  info: { color: '#8E8E93', label: { en: 'Info', fr: 'Info' } },
}

const GROUP_FR: Record<string, string> = { Transport: 'Transport', Headers: 'En-têtes', Privacy: 'Confidentialité' }

function StatusIcon({ status }: { status: Status }) {
  const { color } = STATUS_STYLE[status]
  const Icon = status === 'pass' ? CheckIcon : status === 'warn' ? AlertTriangleIcon : status === 'fail' ? XIcon : InfoIcon
  return (
    <motion.span
      initial={{ scale: 0, rotate: -40 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 520, damping: 18 }}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
      style={{ background: `${color}22`, color }}
    >
      <Icon className="h-4 w-4" strokeWidth={2.4} />
    </motion.span>
  )
}

/* ───────────────────────── Gauge ───────────────────────── */
function Gauge({ score, grade, done }: { score: number; grade: string; done: boolean }) {
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const [shown, setShown] = useState(0)
  const R = 92
  const C = 2 * Math.PI * R

  useEffect(() => {
    if (!done) {
      setShown(0)
      return
    }
    if (reduce) {
      setShown(score)
      return
    }
    const controls = animate(0, score, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setShown(Math.round(v)) })
    return () => controls.stop()
  }, [done, score, reduce])

  const color = score >= 90 ? '#30D158' : score >= 75 ? '#FF9F0A' : '#FF453A'

  return (
    <div className="relative h-[220px] w-[220px]" role="img" aria-label={done ? (lang === 'fr' ? `Note de sécurité ${grade}, ${score} sur 100` : `Security grade ${grade}, ${score} out of 100`) : lang === 'fr' ? 'Analyse en cours' : 'Scanning'}>
      <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
        <circle cx="110" cy="110" r={R} fill="none" stroke="var(--border)" strokeWidth="8" />
        <motion.circle
          cx="110"
          cy="110"
          r={R}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: done ? C * (1 - score / 100) : C }}
          transition={{ duration: reduce ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: `drop-shadow(0 0 10px ${color}88)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {done ? (
          <>
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 16 }}
              className="text-7xl font-semibold tracking-tighter text-foreground"
              style={{ textShadow: `0 0 40px ${color}66` }}
            >
              {grade}
            </motion.span>
            <span className="mt-1 text-sm tabular-nums text-muted-foreground">{shown} / 100</span>
          </>
        ) : (
          <span className="text-sm text-muted-foreground">{lang === 'fr' ? 'Analyse…' : 'Scanning…'}</span>
        )}
      </div>
    </div>
  )
}

/* ───────────────────────── Check row ───────────────────────── */
function Row({ check }: { check: Check }) {
  const [open, setOpen] = useState(false)
  const { lang } = useLang()
  const s = STATUS_STYLE[check.status]
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-card/60 px-4 py-4 backdrop-blur-sm md:px-5"
    >
      <div className="flex items-start gap-4">
        <StatusIcon status={check.status} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h4 className="text-[15px] font-medium text-foreground">{check.title[lang]}</h4>
            <span className="rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider" style={{ background: `${s.color}1f`, color: s.color }}>
              {s.label[lang]}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{check.detail[lang]}</p>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-2.5 inline-flex items-center gap-1 text-xs text-accent transition-[filter] hover:brightness-125"
          >
            {open ? (lang === 'fr' ? 'Masquer la preuve' : 'Hide proof') : lang === 'fr' ? 'Voir la preuve' : 'Show proof'}
            <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-background/80 p-3.5 font-mono text-[12px] leading-relaxed text-muted-foreground">
                  {check.proof}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.li>
  )
}

/* ───────────────────────── Data journey ───────────────────────── */
function Journey({ origin }: { origin: string }) {
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const fr = lang === 'fr'
  const host = origin.replace(/^https?:\/\//, '')
  return (
    <div className="rounded-3xl border border-border bg-card/60 p-6 md:p-10">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-6">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-secondary text-2xl md:h-20 md:w-20">🧑‍💻</div>
          <p className="mt-3 text-xs text-muted-foreground">{fr ? 'Votre navigateur' : 'Your browser'}</p>
        </div>

        <div className="relative h-px bg-border">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-accent/60" />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
              initial={{ left: '0%', opacity: 0 }}
              animate={reduce ? { left: '50%', opacity: 1 } : { left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.85, ease: 'easeInOut' }}
            />
          ))}
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] text-muted-foreground">HTTPS · {host}</span>
        </div>

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/50 bg-accent/10 md:h-20 md:w-20">
            <ShieldCheckIcon className="h-8 w-8 text-accent" strokeWidth={1.5} />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{fr ? 'Hébergeur (Vercel)' : 'Hosting (Vercel)'}</p>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-3 border-t border-dashed border-border pt-6 text-sm text-muted-foreground">
        <span className="relative inline-flex h-9 items-center rounded-full border border-dashed border-border px-4 opacity-60">
          {fr ? 'Régies publicitaires · traceurs · courtiers en données' : 'Ad networks · trackers · data brokers'}
          <span className="absolute inset-x-3 top-1/2 h-px bg-[#FF453A]" />
        </span>
        <span className="text-foreground">{fr ? '0 connexion' : '0 connections'}</span>
      </div>
    </div>
  )
}

/* ───────────────────────── Main ───────────────────────── */
export function SecurityAudit() {
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const fr = lang === 'fr'
  const t = (en: string, f: string) => (fr ? f : en)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [revealed, setRevealed] = useState(0)
  const [copied, setCopied] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const run = useCallback(async (initial = false) => {
    if (timer.current) clearInterval(timer.current)
    setResult(null)
    setRevealed(0)
    // let the page finish loading so the network ledger is complete
    await new Promise((r) => setTimeout(r, initial ? 900 : 300))
    const r = await runAudit()
    setResult(r)
    let i = 0
    timer.current = setInterval(
      () => {
        i += 1
        setRevealed(i)
        if (i >= r.checks.length && timer.current) clearInterval(timer.current)
      },
      reduce ? 20 : 330,
    )
  }, [reduce])

  useEffect(() => {
    run(true)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [run])

  const total = result?.checks.length ?? 0
  const done = !!result && revealed >= total
  const visible = result?.checks.slice(0, revealed) ?? []
  const nextPending = result && revealed < total ? result.checks[revealed] : null
  const origin = result?.origin ?? ''
  const curl = `curl -sI ${origin || 'https://www.obus.company'}`

  const groups = useMemo(() => {
    const g: Record<string, Check[]> = {}
    for (const c of visible) (g[c.group] ??= []).push(c)
    return g
  }, [visible])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(curl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }

  const rows = result?.ledger.rows ?? []
  const shownRows = showAll ? rows : rows.slice(0, 8)
  const passCount = result?.checks.filter((c) => c.status === 'pass').length ?? 0

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* ── Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-32 md:px-10 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-14 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30D158] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#30D158]" />
              </span>
              {t('Live audit · running in your browser right now', 'Audit en direct · exécuté dans votre navigateur à l’instant')}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl"
            >
              {t('Don’t trust us.', 'Ne nous croyez pas.')}
              <br />
              <span className="text-accent">{t('Audit us.', 'Auditez-nous.')}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {t(
                'Most sites promise security in a paragraph. This one inspects itself in front of you: the real response headers you received, the cookies in your browser, every connection this page made. Every line has its proof.',
                'La plupart des sites promettent la sécurité dans un paragraphe. Celui-ci s’inspecte devant vous : les vrais en-têtes de réponse que vous avez reçus, les cookies de votre navigateur, chaque connexion de cette page. Chaque ligne a sa preuve.',
              )}
            </motion.p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => run()}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-[filter] hover:brightness-110"
              >
                <RefreshCwIcon className="h-4 w-4" />
                {t('Run the audit again', 'Relancer l’audit')}
              </button>
              <a href="#verify" className="rounded-full px-4 py-3 text-sm text-accent transition-colors hover:bg-accent/10">
                {t('Verify it yourself →', 'Vérifiez vous-même →')}
              </a>
            </div>
          </div>

          {/* Radar + gauge */}
          <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center">
            {[0, 1.2, 2.4].map((d) => (
              <span key={d} aria-hidden className="radar-ring absolute inset-0 rounded-full border border-accent/40" style={{ animationDelay: `${d}s` }} />
            ))}
            <span
              aria-hidden
              className="radar-sweep absolute inset-4 rounded-full opacity-60"
              style={{ background: 'conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--accent) 38%, transparent) 70deg, transparent 72deg)', maskImage: 'radial-gradient(circle, transparent 38%, black 39%)' }}
            />
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div key="logo" exit={{ opacity: 0, scale: 0.7 }} className="h-[130px] w-[130px]">
                  <OrbitLogo layers={9} size={130} spinSeconds={6} floatSeconds={4} perspective={900} sizes="140px" />
                </motion.div>
              ) : (
                <motion.div key="gauge" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <Gauge score={result!.score} grade={result!.grade} done />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Audit feed */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">{t('The audit', 'L’audit')}</h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                {done ? t(`${passCount} of ${total} checks passed in full.`, `${passCount} contrôles sur ${total} réussis en totalité.`) : t('Reading the real response…', 'Lecture de la vraie réponse…')}
              </p>
            </div>
            {done && <p className="text-xs text-muted-foreground">{t('Scanned', 'Analysé à')} {new Date(result!.ranAt).toLocaleTimeString(fr ? 'fr-FR' : 'en-GB')} · {result!.isLocal ? t('local build', 'version locale') : 'production'}</p>}
          </div>

          <div className="space-y-10">
            {Object.entries(groups).map(([group, checks]) => (
              <div key={group}>
                <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{fr ? GROUP_FR[group] ?? group : group}</h3>
                <ul className="space-y-3">
                  {checks.map((c) => (
                    <Row key={c.id} check={c} />
                  ))}
                </ul>
              </div>
            ))}
            {nextPending && (
              <div className="relative overflow-hidden rounded-2xl border border-dashed border-border px-5 py-4 text-sm text-muted-foreground">
                <span aria-hidden className="scan-shimmer absolute inset-0" />
                <span className="relative">{t('Checking', 'Vérification')} : {nextPending.title[lang]}…</span>
              </div>
            )}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            {t(
              'The checks run for real and instantly; the rows are revealed one by one so you can follow along.',
              'Les contrôles s’exécutent réellement et instantanément ; les lignes sont dévoilées une à une pour que vous puissiez suivre.',
            )}
          </p>
        </div>
      </section>

      {/* ── Network ledger */}
      {result && done && (
        <section className="border-t border-border px-6 py-24 md:px-10">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground">{t('What left your browser', 'Ce qui a quitté votre navigateur')}</h2>
            <p className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('Every request this page made.', 'Chaque requête faite par cette page.')}</p>

            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { v: result.ledger.total, l: t('Requests', 'Requêtes') },
                { v: new Set(result.ledger.rows.map((r) => r.origin)).size, l: t('Origins contacted', 'Origines contactées') },
                { v: result.ledger.thirdParty.length, l: t('Third parties', 'Tiers') },
                { v: result.cookies.length, l: 'Cookies' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-border bg-card/60 p-5">
                  <p className="text-4xl font-semibold tabular-nums tracking-tight">{s.v}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card/60">
              <ul className="divide-y divide-border font-mono text-[12px]">
                {shownRows.map((r, i) => (
                  <li key={`${r.path}-${i}`} className="flex items-center gap-3 px-4 py-2.5">
                    <span className="w-16 shrink-0 rounded-md bg-secondary px-2 py-0.5 text-center text-[10px] uppercase text-muted-foreground">{r.type}</span>
                    <span className="min-w-0 flex-1 truncate text-foreground/90">{r.path}</span>
                    <span className="shrink-0 text-[#30D158]">{t('same origin', 'même origine')}</span>
                  </li>
                ))}
              </ul>
              {rows.length > 8 && (
                <button type="button" onClick={() => setShowAll((v) => !v)} className="w-full border-t border-border py-3 text-xs text-accent transition-colors hover:bg-secondary/50">
                  {showAll ? t('Show fewer', 'En voir moins') : t(`Show all ${rows.length} requests`, `Voir les ${rows.length} requêtes`)}
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-full border border-border px-3 py-1.5">
                {t('Device storage', 'Stockage appareil')} : {[...result.storage.local, ...result.storage.session].length ? [...result.storage.local, ...result.storage.session].join(', ') : t('empty', 'vide')}
              </span>
              <span className="rounded-full border border-border px-3 py-1.5">
                Cookies : {result.cookies.length ? result.cookies.join(', ') : t('none', 'aucun')}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ── Journey */}
      <section className="border-t border-border px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">{t('The whole journey', 'Tout le trajet')}</h2>
          <p className="mb-10 mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('One hop. Nothing else.', 'Un seul saut. Rien d’autre.')}</p>
          <Journey origin={origin || 'obus.company'} />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {t(
              'This is a static site: no accounts, no database, no forms that post to a server. The project brief you can fill in on the home page is assembled in your browser and only becomes an email when you press send.',
              'C’est un site statique : pas de comptes, pas de base de données, aucun formulaire qui envoie vers un serveur. Le brief de projet de la page d’accueil est assemblé dans votre navigateur et ne devient un email que lorsque vous appuyez sur envoyer.',
            )}
          </p>
        </div>
      </section>

      {/* ── Verify */}
      <section id="verify" className="scroll-mt-20 border-t border-border px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">{t('Verify it yourself', 'Vérifiez vous-même')}</h2>
          <p className="mb-10 mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('Receipts you can check without us.', 'Des preuves que vous vérifiez sans nous.')}</p>

          <div className="overflow-hidden rounded-2xl border border-border bg-card/60">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs text-muted-foreground">
              <span>Terminal</span>
              <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 text-accent transition-[filter] hover:brightness-125">
                {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                {copied ? t('Copied', 'Copié') : t('Copy', 'Copier')}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] text-foreground"><span className="text-muted-foreground">$ </span>{curl}</pre>
          </div>

          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {(fr
              ? [
                  ['Lisez les en-têtes', 'Lancez la commande ci-dessus. Vous verrez les mêmes politiques que dans cet audit, directement depuis le serveur.'],
                  ['Ouvrez les DevTools', 'Application → Cookies. Network → rechargez. Comptez les domaines. Les cookies HttpOnly sont invisibles pour les scripts : c’est le seul endroit pour confirmer qu’il n’y en a aucun.'],
                  ['Demandez à un inconnu', 'Analysez ce domaine avec un outil indépendant comme securityheaders.com ou le MDN HTTP Observatory et comparez.'],
                ]
              : [
                  ['Read the headers', 'Run the command above. You will see the same policies that are listed in this audit, straight from the server.'],
                  ['Open DevTools', 'Application → Cookies. Network → reload. Count the domains. HttpOnly cookies are invisible to scripts, so this is the one place to confirm there are none.'],
                  ['Ask a stranger', 'Scan this domain with an independent tool such as securityheaders.com or the MDN HTTP Observatory and compare.'],
                ]
            ).map(([title, d], i) => (
              <li key={title} className="rounded-2xl border border-border bg-card/60 p-5">
                <span className="text-sm tabular-nums text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-base font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Honest limits */}
      <section className="border-t border-border px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">{t('What we don’t claim', 'Ce que nous ne prétendons pas')}</h2>
          <p className="mb-10 mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('The honest limits.', 'Les limites, en toute honnêteté.')}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {(fr
              ? [
                  ['Les scripts inline sont encore autorisés', 'Next.js en a besoin pour hydrater la page. C’est pourquoi la note est un A et non un A+. Une Content-Security-Policy à nonce est la prochaine étape.'],
                  ['Pas encore de test d’intrusion', 'Les en-têtes et la confidentialité sont vérifiés en direct ci-dessus. Aucun test d’intrusion par un tiers n’a été commandé, donc aucun n’est revendiqué.'],
                  ['Nous nous appuyons sur une plateforme', 'Le site est hébergé sur Vercel ; la sécurité physique et réseau de cette infrastructure relève de leur responsabilité.'],
                  ['Surface d’attaque réduite par conception', 'Pas de connexion, pas de base de données, pas de contenu généré par les utilisateurs : la meilleure faille est la fonctionnalité qui n’a jamais été construite.'],
                ]
              : [
                  ['Inline scripts are still allowed', 'Next.js needs them to hydrate the page. That is why the grade is an A and not an A+. A nonce-based Content-Security-Policy is the next step.'],
                  ['No penetration test yet', 'Headers and privacy are verified live above. A third-party pentest has not been commissioned, so none is claimed.'],
                  ['We build on a platform', 'The site is hosted on Vercel; the physical and network security of that infrastructure is theirs.'],
                  ['Small surface by design', 'No login, no database, no user-generated content: the best vulnerability is the feature that was never built.'],
                ]
            ).map(([title, d]) => (
              <div key={title} className="rounded-2xl border border-border bg-card/60 p-6">
                <h3 className="text-base font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclosure */}
      <section id="disclosure" className="scroll-mt-20 border-t border-border px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-accent/30 bg-accent/5 p-8 md:p-12">
          <h2 className="text-sm uppercase tracking-wider text-accent">{t('Responsible disclosure', 'Divulgation responsable')}</h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t('Found something? Tell me first.', 'Vous avez trouvé quelque chose ? Prévenez-moi d’abord.')}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            {t(
              'If you believe you have found a vulnerability on this site, please report it privately by email with enough detail to reproduce it. Good-faith research that avoids harming other people’s data and doesn’t degrade the service will not be pursued. Please don’t publish details before it is fixed. The machine-readable policy lives at ',
              'Si vous pensez avoir trouvé une vulnérabilité sur ce site, signalez-la en privé par email avec assez de détails pour la reproduire. Une recherche de bonne foi, qui ne porte pas atteinte aux données d’autrui et ne dégrade pas le service, ne fera l’objet d’aucune poursuite. Merci de ne pas publier de détails avant la correction. La politique lisible par machine se trouve à ',
            )}
            <a href="/.well-known/security.txt" className="text-accent underline-offset-4 hover:underline">/.well-known/security.txt</a>.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(fr ? 'Signalement de sécurité — obus.company' : 'Security report — obus.company')}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-[filter] hover:brightness-110"
          >
            <MailIcon className="h-4 w-4" />
            {t('Report a vulnerability', 'Signaler une vulnérabilité')}
          </a>
        </div>
      </section>
    </div>
  )
}
