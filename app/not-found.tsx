import type { Metadata } from 'next'
import Link from 'next/link'

// Replaces Next.js's default 404, which shipped with two conflicting robots
// tags (noindex and the layout's index, follow) and no way back into the site.
export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

const LINKS = [
  { href: '/products', label: 'Pallet types and sizes' },
  { href: '/pallet-pricing-sri-lanka', label: 'Pallet prices in Sri Lanka' },
  { href: '/heat-treated-pallets', label: 'ISPM 15 heat-treated pallets' },
  { href: '/container-pallet-calculator', label: 'Container pallet calculator' },
  { href: '/blog', label: 'Guides and articles' },
]

export default function NotFound() {
  return (
    <section className="section-padding cream-texture">
      <div className="container-content max-w-2xl">
        <p className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
          404
        </p>
        <h1 className="font-display text-4xl font-semibold text-primary mb-4">
          We couldn&apos;t find that page
        </h1>
        <p className="font-body text-charcoal/70 leading-relaxed mb-8">
          The link may be old or mistyped. These pages are a good place to start, or get in touch and
          we&apos;ll help you find the right pallet.
        </p>
        <ul className="space-y-3 mb-10">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="font-body text-primary underline underline-offset-4 hover:text-accent">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="btn-primary justify-center">
            Request a quote →
          </Link>
          <a
            href="https://wa.me/94714711417?text=Hi%20CeyPall%2C%20I%20need%20a%20pallet%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20BA5A] text-white font-body font-semibold text-sm px-6 py-3 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
