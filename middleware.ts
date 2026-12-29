import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { stripTrailingJunk } from '@/lib/urlCleanup'

const WWW_HOST = 'www.ceypall.com'
const BASE = `https://${WWW_HOST}`

export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0] ?? ''
  const { pathname, search } = request.nextUrl

  // Stray punctuation from badly parsed links (e.g. ".../container)" from a
  // Markdown link in llms.txt) → clean path, with a 308. On the apex domain the
  // next.config.mjs apex → www redirect runs first, so that rare case takes two
  // hops and still ends on the clean www URL.
  const cleaned = stripTrailingJunk(pathname)
  if (cleaned !== null) {
    if (host === 'ceypall.com') {
      return NextResponse.redirect(`${BASE}${cleaned}${search}`, 308)
    }
    // Stay on the current host so previews and localhost don't jump to production.
    const url = request.nextUrl.clone()
    url.pathname = cleaned
    return NextResponse.redirect(url, 308)
  }

  if (host === 'ceypall.com') {
    return NextResponse.redirect(`${BASE}${pathname}${search}`, 308)
  }

  const response = NextResponse.next()

  const canonical = pathname === '/' ? BASE : `${BASE}${pathname}`
  response.headers.set(
    'Link',
    `<${canonical}>; rel="alternate"; hreflang="en-LK", <${canonical}>; rel="alternate"; hreflang="x-default"`,
  )

  return response
}

export const config = {
  matcher: '/((?!_next/static|_next/image|api/|favicon\\.ico|favicon\\.png|apple-touch-icon\\.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff2?|xml|txt|webmanifest)).*)',
}
