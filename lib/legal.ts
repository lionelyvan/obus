import { CONTACT_EMAIL } from './ui-events'

/**
 * ── SINGLE SOURCE OF TRUTH FOR THE LEGAL PAGE ─────────────────────────────
 * Fill the `null` fields as soon as your activity is registered
 * (French law, LCEN art. 6-III: a professional publisher must show name,
 * address, phone and email; plus SIRET / RCS / VAT number once they exist).
 * While a field is `null`, the page shows "registration in progress"
 * instead of inventing anything.
 */
export const legal = {
  updated: '2026-10-25',
  siteName: 'OBUS',
  domain: 'obus.company',

  publisher: 'Lionel Bian',
  publicationDirector: 'Lionel Bian',
  email: CONTACT_EMAIL,

  /** e.g. 'Entrepreneur individuel (micro-entreprise)' */
  legalStatus: null as string | null,
  /** e.g. '123 456 789 00012' */
  siret: null as string | null,
  /** VAT number, if applicable (e.g. 'FR12 123456789') */
  vat: null as string | null,
  /** Professional postal address — mandatory for a professional publisher */
  address: null as string | null,
  /** Phone — mandatory for a professional publisher */
  phone: null as string | null,

  host: {
    name: 'Vercel Inc.',
    // Verify against https://vercel.com/legal before going live.
    address: '340 S Lemon Ave #4133, Walnut, CA 91789, USA',
    website: 'https://vercel.com',
    email: 'privacy@vercel.com',
  },

  /** Contact for data-protection requests */
  dpoEmail: CONTACT_EMAIL,
}
