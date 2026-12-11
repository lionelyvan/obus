import { NextRequest, NextResponse } from 'next/server'
import { isLocale, pickLocale } from '@/lib/locale'

/**
 * Sends visitors to the right language:
 *   /            → /fr or /en (from the browser's Accept-Language, no cookie)
 *   /security    → /fr/security … (old links keep working)
 * Paths that already start with /fr or /en pass through untouched.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split('/')[1] ?? ''
  if (isLocale(first)) return NextResponse.next()

  const lang = pickLocale(request.headers.get('accept-language'))
  const url = request.nextUrl.clone()
  url.pathname = `/${lang}${pathname === '/' ? '' : pathname}`
  const res = NextResponse.redirect(url)
  res.headers.set('Vary', 'Accept-Language')
  return res
}

export const config = {
  // Skip Next internals, Vercel's own routes, the API and any file (anything with a dot).
  matcher: ['/((?!_next|_vercel|api|.*\\..*).*)'],
}
