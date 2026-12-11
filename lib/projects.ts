/**
 * Honest category of each project.
 * RULE — a project is « client » only if (1) a third party commissioned it,
 * (2) they agreed in writing to show it, (3) you can state your exact role.
 * Otherwise use prototype / personal / design. Never show a result you can't source.
 */
export type ProjectKind = 'client' | 'prototype' | 'personal' | 'design'

export const KIND_LABEL: Record<ProjectKind, { fr: string; en: string }> = {
  client: { fr: 'Réalisation client', en: 'Client project' },
  prototype: { fr: 'Prototype produit', en: 'Product prototype' },
  personal: { fr: 'Projet personnel', en: 'Personal project' },
  design: { fr: 'Exploration de design', en: 'Design exploration' },
}

export const DEFAULT_ROLE = {
  fr: 'Conception, design et développement complets.',
  en: 'Complete design and development.',
}

export interface Project {
  title: string
  industry: string
  description: string
  tags: string[]
  image: string
  url: string
  githubUrl?: string
  /** TODO: verify each project's real status (see ProjectKind rule). */
  kind: ProjectKind
  /** Shown on the homepage (keep 2–3 of your strongest). */
  featured: boolean
  /** Your exact role. Falls back to DEFAULT_ROLE. */
  role?: { fr: string; en: string }
  /** TODO (optional) — fill when real, shown only if present. */
  problem?: { fr: string; en: string }
  result?: { fr: string; en: string }
  testimonial?: { fr: string; en: string; author: string }
  /** French overrides (any field left out falls back to English). */
  fr?: { industry?: string; description?: string }
}

export const projects: Project[] = [
  {
    title: 'IDREO PROTOCOL',
    industry: 'SaaS · Personal Productivity',
    description: 'Protocol-based verification system designed to transform real-world actions into verifiable digital authority. Users complete operational protocols, submit proofs, and progressively build measurable reputation indexes through Rheo and Impact scoring.',
    tags: ['TypeScript', 'React', 'Next.js', 'TailwindCSS', 'Firebase','Git'],
    image: '/idreo.jpg',
    url: 'https://idreo.vercel.app',
    kind: 'prototype',
    featured: true,
    fr: { industry: 'SaaS · Productivité personnelle', description: 'Système de vérification par protocoles conçu pour transformer des actions réelles en autorité numérique vérifiable. Les utilisateurs accomplissent des protocoles opérationnels, soumettent des preuves et construisent progressivement des indices de réputation mesurables grâce aux scores Rheo et Impact.' },
  },
  {
    title: 'Axiogen-X',
    industry: 'AI · Personal Coaching',
    description: 'Axiogen-x is your personal AI coach. Set a goal, and the app builds your complete system: strategic plan, daily tasks, and discipline tracking, AI mentors you to execute, not just plan',
    tags: ['Firebase', 'Design', 'Next.js', 'TailwindCSS', 'TypeScript','OpenAI API'],
    image: '/axxiogenX.jpg',
    url: 'https://axiogex.vercel.app',
    kind: 'prototype',
    featured: true,
    fr: { industry: 'IA · Coaching personnel', description: 'Axiogen-x est votre coach IA personnel. Fixez un objectif et l’application construit votre système complet : plan stratégique, tâches quotidiennes et suivi de la discipline. L’IA vous accompagne pour exécuter, pas seulement planifier.' },
  },
  {
    title: 'earthStream.',
    industry: 'Risk Intelligence · InsurTech',
    description: 'earthStream is a real-time planetary intelligence platform for risk managers, insurers, and geopolitical analysts. Monitor 500+ cities, live flights, and breaking global events — all on one interactive globe.',
    tags: ['Design', 'TypeScript', 'Next.js', 'TailwindCSS', 'APIs REST','supabase'],
    image: '/earthstream.jpg',
    url: 'https://earth-os-simulation.vercel.app',
    kind: 'prototype',
    featured: true,
    fr: { industry: 'Intelligence des risques · InsurTech', description: 'earthStream est une plateforme de renseignement planétaire en temps réel pour les gestionnaires de risques, les assureurs et les analystes géopolitiques. Surveillez plus de 500 villes, les vols en direct et les événements mondiaux marquants — le tout sur un seul globe interactif.' },
  },
  {
    title: 'Tribe',
    industry: 'Social Fitness Platform',
    description: 'TRIBE is a social fitness platform designed to transform the traditional gym experience into a connected and engaging community.The platform allows gym members to create profiles, connect with other members, share their progress, participate in challenges, and stay motivated through social interaction.',
    tags: ['Responsive Design', 'TypeScript', 'Next.js','CSS / CSS Modules','','supabase'],
    image: '/tribe.jpg',
    url: 'https://tribe-to.vercel.app',
    kind: 'prototype',
    featured: false,
    fr: { industry: 'Plateforme de fitness social', description: 'TRIBE est une plateforme de fitness social conçue pour transformer l’expérience traditionnelle de la salle de sport en une communauté connectée et engageante. Elle permet aux membres de créer un profil, de se connecter aux autres, de partager leurs progrès, de participer à des défis et de rester motivés grâce à l’interaction sociale.' },
  },
   {
    title: 'rygo-wallet',
    industry: 'Digital payments · Cameroon',
    description: 'RYGO Wallet is a digital payment solution built for Cameroon. One seamless app to order your card, get it delivered, and make payments with ease.',
    tags: ['Responsive Design', 'TypeScript', 'Next.js','CSS / CSS Modules','','supabase','API REST'],
    image: '/rygo-wallet.jpg',
    url: 'https://rygo-wallet.vercel.app',
    kind: 'prototype',
    featured: false,
    fr: { industry: 'Paiement digital · Cameroun', description: 'RYGO Wallet est une solution de paiement numérique conçue pour le Cameroun. Une seule application pour commander votre carte, vous la faire livrer et payer en toute simplicité.' },
  },
  {
    title: 'LowForHer',
    industry: '',
    description: '',
    tags: ['Responsive Design', 'TypeScript', 'Next.js','CSS / CSS Modules','','supabase','API REST'],
    image: '/lowforher.jpg',
    url: 'https://low-for-her.vercel.app',
    kind: 'prototype',
    featured: false,
  },
]

/** Project with the French overrides applied when `lang` is 'fr'. */
export function localize(p: Project, lang: 'fr' | 'en'): Project {
  if (lang !== 'fr' || !p.fr) return p
  return { ...p, ...p.fr }
}

export const featuredProjects = projects.filter((p) => p.featured)
