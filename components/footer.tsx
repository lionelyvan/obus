'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useLang, useLocalePath } from '@/lib/i18n'
import { LinkedinIcon, MailIcon, ShieldCheckIcon } from 'lucide-react'
import { site } from '@/lib/site'

const footerLinks = [
  { name: 'Offers', fr: 'Offres', href: '/#offers' },
  { name: 'Projects', fr: 'Projets', href: '/#work' },
  { name: 'Process', fr: 'Méthode', href: '/#process' },
  { name: 'FAQ', fr: 'FAQ', href: '/#faq' },
  { name: 'Contact', fr: 'Contact', href: '/#contact' },
]

const socialLinks = [
  { name: 'LinkedIn', href: site.linkedin, icon: LinkedinIcon },
  { name: 'Email', href: `mailto:${site.email}`, icon: MailIcon },
]

export function Footer() {
  const { lang } = useLang()
  const lp = useLocalePath()
  const fr = lang === 'fr'
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="pt-16 pb-8 px-6 md:px-12 lg:px-16 border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 pb-12">
          <div className="max-w-xs">
            <span className="text-base font-semibold tracking-tight text-foreground">
              OBUS
            </span>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {fr ? 'Des sites et produits web qui inspirent confiance.' : 'Websites and web products that build trust.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                {fr ? 'Navigation' : 'Navigate'}
              </h4>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={lp(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {fr ? link.fr : link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                {fr ? 'Suivre' : 'Connect'}
              </h4>
              <ul className="space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <link.icon className="w-4 h-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} OBUS
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={lp('/security')}
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ShieldCheckIcon className="w-3.5 h-3.5 text-[#30D158]" />
              {fr ? 'Sécurité' : 'Security'}
              <span className="rounded-full bg-[#30D158]/15 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#30D158]">
                {fr ? 'Audit en direct' : 'Live audit'}
              </span>
            </Link>
            <Link
              href={lp('/legal')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {fr ? 'Mentions légales & confidentialité' : 'Legal & Privacy'}
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
