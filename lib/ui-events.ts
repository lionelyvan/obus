// Tiny event bus so any component (hero, header, command palette, contact…)
// can open the global overlays without prop-drilling or a context provider.
import { site } from './site'

export const OPEN_BRIEF = 'obus:open-brief'
export const OPEN_PALETTE = 'obus:open-palette'

/** Stable ids of the three offers — used to pre-select the brief. */
export const BRIEF_TYPE = {
  site: 'Conversion website',
  landing: 'Launch landing page',
  product: 'Custom web product',
  unsure: 'Not sure yet',
} as const

export const openBrief = (type?: string) => {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(OPEN_BRIEF, { detail: { type } }))
}
export const openPalette = () => {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(OPEN_PALETTE))
}

export const CONTACT_EMAIL = site.email
