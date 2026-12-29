import type { Metadata } from 'next'
import Link from 'next/link'

// Reviewed by CeyPall on 29 December 2026. It describes what the site's code
// actually does (contact form, GA4 and Google Ads under Consent Mode, the Meta
// Pixel after consent, WhatsApp links). Update it, and the date below, if any
// of that changes.
const UPDATED = '29 December 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How CeyPall (Pvt) Ltd collects, uses and protects personal data from quote requests, enquiries and visits to ceypall.com, and how to exercise your rights.',
  alternates: { canonical: 'https://www.ceypall.com/privacy' },
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-2xl font-semibold text-primary mt-12 mb-4">{children}</h2>
}

export default function PrivacyPage() {
  return (
    <section className="section-padding cream-texture">
      <article className="container-content max-w-3xl font-body text-charcoal/80 leading-relaxed [&_p]:mb-4 [&_li]:mb-2">
        <h1 className="font-display text-4xl font-semibold text-primary mb-2">Privacy Policy</h1>
        <p className="text-sm text-charcoal/60">Last updated {UPDATED}</p>

        <p>
          This policy explains how CeyPall (Pvt) Ltd (&ldquo;CeyPall&rdquo;, &ldquo;we&rdquo;), registration no.
          PV 00341995, of 1088 Colombo Road, Daluwakotuwa, Kochchikade, Sri Lanka, handles personal data
          collected through www.ceypall.com. We process personal data in line with Sri Lanka&apos;s Personal Data
          Protection Act, No. 9 of 2022.
        </p>

        <H2>What we collect</H2>
        <ul className="list-disc pl-6">
          <li>
            <strong>Quote and enquiry details.</strong> When you use our quote form we collect your name and phone
            number, and anything else you choose to give: company, email address, location, industry, pallet use,
            quantity and your message. If you arrive from one of our calculators, the form may be pre-filled with
            the pallet size and quantity you chose.
          </li>
          <li>
            <strong>Messages you send us directly</strong> by phone, WhatsApp or email.
          </li>
          <li>
            <strong>Usage data, if you accept cookies.</strong> Pages visited, how you arrived, device and browser
            type, approximate location and actions such as using a calculator or submitting the form.
          </li>
        </ul>

        <H2>How we use it</H2>
        <ul className="list-disc pl-6">
          <li>To reply to your enquiry, prepare a quotation and supply and deliver pallets you order.</li>
          <li>To keep records of enquiries and orders for our business and legal obligations.</li>
          <li>
            With your consent, to understand how the site is used, measure our advertising and show our ads to
            people who have visited the site.
          </li>
        </ul>
        <p>We do not sell personal data.</p>

        <H2>Cookies and analytics</H2>
        <p>
          When you first visit, we ask whether you accept analytics and advertising cookies. Until you accept,
          Google Analytics and Google Ads run in a restricted mode that sets no analytics or advertising cookies,
          and the Meta (Facebook) Pixel does not load at all. If you decline, that stays the case.
        </p>
        <p>
          If you accept, we use Google Analytics 4 and Google Ads (Google LLC) and the Meta Pixel (Meta Platforms,
          Inc.). These providers may process data outside Sri Lanka under their own privacy terms. Your choice is
          saved in your browser. To change it, clear this site&apos;s data in your browser settings and you will be
          asked again on your next visit.
        </p>

        <H2>Who we share it with</H2>
        <ul className="list-disc pl-6">
          <li>Our staff who handle enquiries and orders.</li>
          <li>
            Service providers that run the site and our email (website hosting and email delivery), and the
            analytics and advertising providers named above if you accepted cookies.
          </li>
          <li>
            We usually deliver with our own vehicles. When we use an outside transport provider, we give them only
            the name, phone number and address needed to deliver your order.
          </li>
          <li>Authorities, where the law requires it.</li>
        </ul>
        <p>
          If you contact us on WhatsApp, your messages are also handled under WhatsApp&apos;s own privacy policy.
        </p>

        <H2>How long we keep it</H2>
        <p>
          Enquiries that do not lead to an order are deleted within 6 months. If you place an order, we keep your
          details for as long as we supply you and as our accounting and legal obligations require, and then
          delete them.
        </p>

        <H2>Your rights</H2>
        <p>
          You can ask us to give you a copy of the personal data we hold about you, correct it, delete it, or stop
          using it, and you can withdraw consent you have given at any time. To do so, email{' '}
          <a href="mailto:office@ceypall.com" className="text-primary underline underline-offset-2">
            office@ceypall.com
          </a>{' '}
          or call <a href="tel:+94714711417" className="text-primary underline underline-offset-2">+94 71 471 1417</a>.
          If you are not satisfied with our response, you may complain to Sri Lanka&apos;s Data Protection Authority.
        </p>

        <H2>Security</H2>
        <p>
          The site is served over HTTPS and form submissions are sent to us over an encrypted connection. Access to
          enquiries is limited to the people who need it.
        </p>

        <H2>Changes</H2>
        <p>
          We will update this page if our practices change, and revise the date at the top. Questions about this
          policy are welcome at any time; see our <Link href="/contact" className="text-primary underline underline-offset-2">contact page</Link>.
        </p>
      </article>
    </section>
  )
}
