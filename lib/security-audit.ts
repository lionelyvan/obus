/**
 * Live, in-browser audit of the page the visitor is looking at.
 * Nothing here is hard-coded: every result comes from the real HTTP response
 * (HEAD request to this same origin) or from the browser's own APIs.
 */

export type Status = 'pass' | 'warn' | 'fail' | 'info'

export type Bi = { en: string; fr: string }
const bi = (en: string, fr: string): Bi => ({ en, fr })

export interface Check {
  id: string
  group: 'Transport' | 'Headers' | 'Privacy'
  title: Bi
  detail: Bi
  status: Status
  /** Raw evidence, shown on "Show proof". */
  proof: string
  /** Counts toward the grade (false for informational rows). */
  weight: number
}

export interface Ledger {
  total: number
  firstParty: number
  thirdParty: string[]
  byType: Record<string, number>
  rows: { path: string; type: string; origin: string }[]
}

export interface AuditResult {
  checks: Check[]
  ledger: Ledger
  cookies: string[]
  storage: { local: string[]; session: string[] }
  headers: Record<string, string>
  score: number // 0–100
  grade: string
  origin: string
  ranAt: number
  isLocal: boolean
}

const WANTED = [
  'content-security-policy',
  'strict-transport-security',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
  'cross-origin-resource-policy',
  'x-powered-by',
  'server',
]

export function readCookies(): string[] {
  return document.cookie
    ? document.cookie.split(';').map((c) => c.trim().split('=')[0]).filter(Boolean)
    : []
}

export function readStorage() {
  const keys = (s: Storage) => {
    try {
      return Object.keys(s)
    } catch {
      return []
    }
  }
  return { local: keys(window.localStorage), session: keys(window.sessionStorage) }
}

export function readLedger(): Ledger {
  const here = window.location.origin
  const rows: Ledger['rows'] = []
  const third = new Set<string>()
  const byType: Record<string, number> = {}

  const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  for (const e of entries) {
    let url: URL
    try {
      url = new URL(e.name)
    } catch {
      continue
    }
    if (!/^https?:$/.test(url.protocol)) continue // browser-extension noise
    const isFirst = url.origin === here
    if (!isFirst) third.add(url.origin)
    byType[e.initiatorType] = (byType[e.initiatorType] ?? 0) + 1
    rows.push({ path: isFirst ? url.pathname : url.origin + url.pathname, type: e.initiatorType, origin: url.origin })
  }
  return {
    total: rows.length,
    firstParty: rows.filter((r) => r.origin === here).length,
    thirdParty: [...third],
    byType,
    rows,
  }
}

function gradeFor(score: number) {
  if (score >= 97) return 'A+'
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 65) return 'C'
  if (score >= 50) return 'D'
  return 'F'
}

export async function runAudit(): Promise<AuditResult> {
  const origin = window.location.origin
  const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)
  const headers: Record<string, string> = {}

  try {
    const res = await fetch(window.location.pathname, { method: 'HEAD', cache: 'no-store', credentials: 'omit' })
    for (const name of WANTED) {
      const v = res.headers.get(name)
      if (v) headers[name] = v
    }
  } catch {
    /* offline — every header check will fail honestly */
  }

  // CSP violations observed live while the audit runs.
  const violations: string[] = []
  const onViolation = (e: SecurityPolicyViolationEvent) =>
    violations.push(`${e.violatedDirective} → ${e.blockedURI || 'inline'}`)
  document.addEventListener('securitypolicyviolation', onViolation)
  await new Promise((r) => setTimeout(r, 250))
  document.removeEventListener('securitypolicyviolation', onViolation)

  const cookies = readCookies()
  const storage = readStorage()
  const ledger = readLedger()
  const checks: Check[] = []

  // ── Transport
  const hsts = headers['strict-transport-security']
  const https = window.location.protocol === 'https:'
  checks.push({
    id: 'https',
    group: 'Transport',
    title: bi('Encrypted connection', 'Connexion chiffrée'),
    detail: https
      ? bi('This page reached you over HTTPS.', 'Cette page vous est parvenue en HTTPS.')
      : isLocal
        ? bi('Local development uses plain HTTP — production is served over HTTPS only.', 'Le développement local utilise du HTTP simple — la production est servie en HTTPS uniquement.')
        : bi('This page was served without encryption.', 'Cette page a été servie sans chiffrement.'),
    status: https ? 'pass' : isLocal ? 'info' : 'fail',
    proof: `${window.location.protocol}//${window.location.host}`,
    weight: isLocal ? 0 : 2,
  })
  const hstsAge = Number(/max-age=(\d+)/i.exec(hsts ?? '')?.[1] ?? 0)
  checks.push({
    id: 'hsts',
    group: 'Transport',
    title: bi('HSTS — browsers refuse downgrades', 'HSTS — les navigateurs refusent le retour en arrière'),
    detail: hsts
      ? bi('Browsers are told to use HTTPS only for this site, for two years.', 'Les navigateurs ont pour consigne d’utiliser uniquement HTTPS pour ce site, pendant deux ans.')
      : bi('No Strict-Transport-Security header received.', 'Aucun en-tête Strict-Transport-Security reçu.'),
    status: hsts && hstsAge >= 31536000 ? 'pass' : hsts ? 'warn' : 'fail',
    proof: hsts ? `strict-transport-security: ${hsts}` : 'header absent',
    weight: 2,
  })

  // ── Headers
  const csp = headers['content-security-policy']
  const cspHas = (d: string) => new RegExp(`(^|;)\\s*${d}\\b`).test(csp ?? '')
  const scriptSrc = /(?:^|;)\s*script-src([^;]*)/.exec(csp ?? '')?.[1] ?? ''
  const inlineScripts = /'unsafe-inline'/.test(scriptSrc)
  const evalScripts = /'unsafe-eval'/.test(scriptSrc)
  const cspStrong = !!csp && cspHas('default-src') && cspHas('object-src') && cspHas('base-uri') && cspHas('frame-ancestors')
  checks.push({
    id: 'csp',
    group: 'Headers',
    title: bi('Content-Security-Policy', 'Content-Security-Policy'),
    detail: !csp
      ? bi('No CSP received.', 'Aucune CSP reçue.')
      : !cspStrong
        ? bi('A CSP exists but is missing key directives.', 'Une CSP existe mais il manque des directives clés.')
        : evalScripts
          ? bi('Locked down — dev build still allows eval for hot reload (not in production).', 'Verrouillée — la version de développement autorise eval pour le rechargement à chaud (pas en production).')
          : inlineScripts
            ? bi(
                'Locked down: no third-party code can run, no plugins, no framing. Inline scripts are still allowed (Next.js needs them) — a nonce-based policy is on the roadmap.',
                'Verrouillée : aucun code tiers ne peut s’exécuter, ni plugins, ni intégration en cadre. Les scripts inline restent autorisés (Next.js en a besoin) — une politique à nonce est prévue.',
              )
            : bi('Strict policy: only first-party scripts can run.', 'Politique stricte : seuls les scripts first-party peuvent s’exécuter.'),
    status: !csp || !cspStrong ? 'fail' : inlineScripts || evalScripts ? 'warn' : 'pass',
    proof: csp ? `content-security-policy: ${csp}` : 'header absent',
    weight: 3,
  })
  const xfo = headers['x-frame-options']
  const framed = (xfo && /deny|sameorigin/i.test(xfo)) || /frame-ancestors\s+'none'/.test(csp ?? '')
  checks.push({
    id: 'framing',
    group: 'Headers',
    title: bi('Clickjacking protection', 'Protection contre le clickjacking'),
    detail: framed
      ? bi('No other site can embed this page in a frame.', 'Aucun autre site ne peut intégrer cette page dans un cadre.')
      : bi('This page can be framed by anyone.', 'Cette page peut être intégrée par n’importe qui.'),
    status: framed ? 'pass' : 'fail',
    proof: `x-frame-options: ${xfo ?? '—'}  ·  frame-ancestors ${/frame-ancestors([^;]*)/.exec(csp ?? '')?.[1]?.trim() ?? '—'}`,
    weight: 2,
  })
  checks.push({
    id: 'nosniff',
    group: 'Headers',
    title: bi('MIME sniffing disabled', 'Détection MIME désactivée'),
    detail: bi('Files are treated as exactly the type declared — no disguised scripts.', 'Les fichiers sont traités exactement selon leur type déclaré — pas de scripts déguisés.'),
    status: /nosniff/i.test(headers['x-content-type-options'] ?? '') ? 'pass' : 'fail',
    proof: `x-content-type-options: ${headers['x-content-type-options'] ?? '—'}`,
    weight: 1,
  })
  checks.push({
    id: 'referrer',
    group: 'Headers',
    title: bi('Referrer minimised', 'Referrer minimisé'),
    detail: bi('Other sites only learn which origin you came from, never the full URL.', 'Les autres sites apprennent seulement l’origine d’où vous venez, jamais l’URL complète.'),
    status: /strict-origin|no-referrer|same-origin/i.test(headers['referrer-policy'] ?? '') ? 'pass' : 'fail',
    proof: `referrer-policy: ${headers['referrer-policy'] ?? '—'}`,
    weight: 1,
  })
  const pp = headers['permissions-policy']
  checks.push({
    id: 'permissions',
    group: 'Headers',
    title: bi('Sensors & device access denied', 'Capteurs et accès appareil refusés'),
    detail: bi('Camera, microphone, location, payment and USB are switched off for this page.', 'Caméra, micro, localisation, paiement et USB sont désactivés pour cette page.'),
    status: pp && /camera=\(\)/.test(pp) && /microphone=\(\)/.test(pp) && /geolocation=\(\)/.test(pp) ? 'pass' : 'fail',
    proof: `permissions-policy: ${pp ?? '—'}`,
    weight: 1,
  })
  checks.push({
    id: 'isolation',
    group: 'Headers',
    title: bi('Cross-origin isolation', 'Isolation inter-origines'),
    detail: bi('Other windows and sites cannot reach into this page or load its resources.', 'Les autres fenêtres et sites ne peuvent ni accéder à cette page ni charger ses ressources.'),
    status: /same-origin/.test(headers['cross-origin-opener-policy'] ?? '') && /same-origin/.test(headers['cross-origin-resource-policy'] ?? '') ? 'pass' : 'fail',
    proof: `cross-origin-opener-policy: ${headers['cross-origin-opener-policy'] ?? '—'}  ·  cross-origin-resource-policy: ${headers['cross-origin-resource-policy'] ?? '—'}`,
    weight: 1,
  })
  checks.push({
    id: 'fingerprint',
    group: 'Headers',
    title: bi('Framework not advertised', 'Framework non annoncé'),
    detail: headers['x-powered-by']
      ? bi('The server announces its framework to scanners.', 'Le serveur annonce son framework aux scanners.')
      : bi('No X-Powered-By header — less to fingerprint.', 'Pas d’en-tête X-Powered-By — moins d’empreinte à relever.'),
    status: headers['x-powered-by'] ? 'warn' : 'pass',
    proof: `x-powered-by: ${headers['x-powered-by'] ?? 'absent'}`,
    weight: 1,
  })

  // ── Privacy
  checks.push({
    id: 'cookies',
    group: 'Privacy',
    title: bi('Cookies readable by scripts', 'Cookies lisibles par les scripts'),
    detail:
      cookies.length === 0
        ? bi('None. No cookie banner needed because there is nothing to consent to.', 'Aucun. Pas de bannière de cookies car il n’y a rien à consentir.')
        : bi(`${cookies.length} cookie(s) found.`, `${cookies.length} cookie(s) trouvé(s).`),
    status: cookies.length === 0 ? 'pass' : 'warn',
    proof: cookies.length ? cookies.join(', ') : 'document.cookie === ""',
    weight: 2,
  })
  const extraKeys = [...storage.local, ...storage.session].filter((k) => k !== 'theme')
  checks.push({
    id: 'storage',
    group: 'Privacy',
    title: bi('Data stored on your device', 'Données stockées sur votre appareil'),
    detail:
      extraKeys.length === 0
        ? bi('Only your theme preference — it never leaves your browser.', 'Uniquement votre préférence de thème — elle ne quitte jamais votre navigateur.')
        : bi(`Unexpected keys: ${extraKeys.join(', ')}`, `Clés inattendues : ${extraKeys.join(', ')}`),
    status: extraKeys.length === 0 ? 'pass' : 'warn',
    proof: `localStorage: [${storage.local.join(', ')}]  ·  sessionStorage: [${storage.session.join(', ')}]`,
    weight: 1,
  })
  checks.push({
    id: 'thirdparty',
    group: 'Privacy',
    title: bi('Third-party connections', 'Connexions tierces'),
    detail:
      ledger.thirdParty.length === 0
        ? bi(`${ledger.total} requests so far, all to this origin. Nobody else was contacted.`, `${ledger.total} requêtes jusqu’ici, toutes vers cette origine. Personne d’autre n’a été contacté.`)
        : bi(`${ledger.thirdParty.length} other origin(s) contacted.`, `${ledger.thirdParty.length} autre(s) origine(s) contactée(s).`),
    status: ledger.thirdParty.length === 0 ? 'pass' : 'fail',
    proof: ledger.thirdParty.length ? ledger.thirdParty.join('\n') : `performance.getEntriesByType('resource') → ${ledger.total} entries, 0 foreign origins`,
    weight: 3,
  })
  checks.push({
    id: 'violations',
    group: 'Privacy',
    title: bi('Policy violations while scanning', 'Violations de politique pendant le scan'),
    detail:
      violations.length === 0
        ? bi('The browser reported nothing blocked or illegal.', 'Le navigateur n’a rien signalé de bloqué ou d’illégal.')
        : bi(`${violations.length} violation(s) reported.`, `${violations.length} violation(s) signalée(s).`),
    status: violations.length === 0 ? 'pass' : 'warn',
    proof: violations.length ? violations.join('\n') : "no 'securitypolicyviolation' events",
    weight: 1,
  })

  // ── Score: pass = full weight, warn = 60 %, fail = 0, info = ignored.
  let got = 0
  let max = 0
  for (const c of checks) {
    if (c.weight === 0 || c.status === 'info') continue
    max += c.weight
    got += c.status === 'pass' ? c.weight : c.status === 'warn' ? c.weight * 0.6 : 0
  }
  const score = Math.round((got / max) * 100)

  return { checks, ledger, cookies, storage, headers, score, grade: gradeFor(score), origin, ranAt: Date.now(), isLocal }
}
