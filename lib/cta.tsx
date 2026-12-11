'use client'

import { useT } from './i18n'
import { site } from './site'
import { openBrief } from './ui-events'

/**
 * The ONE primary call-to-action, used everywhere on the page.
 * With a booking link  → « Réserver un appel de cadrage » (opens the calendar).
 * Without              → « Discuter de votre projet » (opens the project brief).
 */
export function usePrimaryCta() {
  const t = useT()
  const booking = !!site.bookingUrl
  return {
    label: booking
      ? t({ fr: 'Réserver un appel de cadrage', en: 'Book a scoping call' })
      : t({ fr: 'Discuter de votre projet', en: 'Discuss your project' }),
    shortLabel: booking
      ? t({ fr: 'Réserver un appel', en: 'Book a call' })
      : t({ fr: 'Discuter du projet', en: 'Discuss a project' }),
    props: booking
      ? { href: site.bookingUrl as string, target: '_blank', rel: 'noopener noreferrer' }
      : {
          href: '#contact',
          onClick: (e: React.MouseEvent) => {
            e.preventDefault()
            openBrief()
          },
        },
  }
}
