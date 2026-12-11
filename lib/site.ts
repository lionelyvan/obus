/**
 * ═══════════════════════════════════════════════════════════════════
 *  OBUS — EDIT HERE
 *  Every value left as `null` is simply hidden on the site (or replaced by a
 *  neutral, honest sentence). Fill them in as soon as you have the real
 *  information — nothing else needs to change.
 * ═══════════════════════════════════════════════════════════════════
 */
/**
 * ⚠ PROPOSED VALUES (no field experience yet) — based on 2026 French market
 * ranges for freelances. They are commitments once published: re-read each
 * line, adjust to what you can really deliver, and review them after your
 * first 3 clients.
 */
/** A value shown in both languages. */
export type Bi = { fr: string; en: string }

export const site = {
  name: 'OBUS',
  founder: 'Lionel Bian',
  city: 'Paris',

  /** TODO: switch to your professional address (e.g. prenom@obus.company). */
  email: 'lionel.bian.pro@gmail.com',
  /** Name of the mailbox provider, used in the privacy notice. */
  mailProvider: 'Gmail / Google',

  linkedin: 'https://www.linkedin.com/in/lionelbian',

  /**
   * TODO: booking link (Cal.com / Calendly …).
   * With a link   → main button = « Réserver un appel de cadrage ».
   * Without (null) → main button = « Discuter de votre projet » (opens the brief).
   */
  bookingUrl: null as string | null,

  /** TODO: set to true ONLY if the scoping call really is free → shows "free, no commitment". */
  scopingCallIsFree: true as boolean | null,

  /** TODO: real reply time, in both languages → shown near the contact buttons. */
  replyTime: { fr: '48 h ouvrées', en: '48 business hours' } as Bi | null,

  /**
   * TODO: "from" prices, in both languages. e.g. { fr: '2 500 €', en: '€2,500' }
   * Shown on the offer cards and in the FAQ. Leave null until decided.
   */
  prices: {
    conversionSite: { fr: '1 800 €', en: '€1,800' } as Bi | null,
    launchPage: { fr: '700 €', en: '€700' } as Bi | null,
    customProduct: { fr: '5 000 €', en: '€5,000' } as Bi | null,
  },

  /** TODO: typical delays, in both languages. e.g. { fr: '3 à 5 semaines', en: '3 to 5 weeks' } */
  delays: {
    conversionSite: { fr: '3 à 4 semaines', en: '3 to 4 weeks' } as Bi | null,
    launchPage: { fr: '1 à 2 semaines', en: '1 to 2 weeks' } as Bi | null,
    customProduct: { fr: '6 à 10 semaines', en: '6 to 10 weeks' } as Bi | null,
  },

  /** TODO: number of correction rounds included (e.g. 2). null = "specified in the proposal". */
  revisionRounds: 2 as number | null,

  /** TODO: true once you commit that the site and code belong to the client after full payment. */
  clientOwnsCode: true as boolean | null,

  /** TODO: maintenance plan, in both languages. null = "optional, detailed in the proposal". */
  maintenance: { fr: 'à partir de 60 €/mois', en: 'from €60/month' } as Bi | null,

  /** TODO: true if copywriting is included, false if the client provides the texts, null = unspecified. */
  copywritingIncluded: false as boolean | null,
}
