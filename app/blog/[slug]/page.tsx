import { getBlogPost, getAllBlogPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { SchemaScript } from '@/components/ui/SchemaScript'
import { author, authorDisplayName, authorJsonLd } from '@/lib/author'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return {
    // Use an absolute title with a short brand suffix so the 20-char
    // "| CeyPall (Pvt) Ltd" template suffix doesn't push blog titles
    // past the SERP truncation point.
    title: { absolute: `${post.seoTitle ?? post.title} | CeyPall` },
    description: post.description,
    alternates: {
      canonical: `https://www.ceypall.com/blog/${params.slug}`,
    },
    openGraph: {
      title: `${post.title} | CeyPall`,
      description: post.description,
      url: `https://www.ceypall.com/blog/${params.slug}`,
      type: 'article',
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | CeyPall`,
      description: post.description,
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  const postUrl = `https://www.ceypall.com/blog/${post.slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url: postUrl,
    datePublished: post.date,
    dateModified: post.lastUpdated || post.date,
    image: {
      '@type': 'ImageObject',
      url: 'https://www.ceypall.com/hero.jpg',
      width: 1200,
      height: 630,
    },
    author: authorJsonLd,
    publisher: {
      '@id': 'https://www.ceypall.com/#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.blog-description', 'h2'],
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ceypall.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ceypall.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
    ],
  }

  const faqJsonLd =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null

  const paragraphs = post.content
    .trim()
    .split('\n')
    .filter((line) => line.trim() !== '')

  // Render a line of body text: convert inline markdown links [label](href)
  // into real anchors (internal → Link, external → <a>) and strip **bold**
  // markers. Without this, links in blog content render as raw markdown text.
  const renderInline = (text: string): React.ReactNode => {
    const linkClass =
      'text-accent underline underline-offset-2 hover:text-accent-hover transition-colors'
    const parts: React.ReactNode[] = []
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let lastIndex = 0
    let match: RegExpExecArray | null
    let key = 0
    const pushText = (raw: string) => {
      if (raw) parts.push(<span key={`t${key++}`}>{raw.replace(/\*\*(.*?)\*\*/g, '$1')}</span>)
    }
    while ((match = linkRegex.exec(text)) !== null) {
      pushText(text.slice(lastIndex, match.index))
      const [, label, href] = match
      if (href.startsWith('/')) {
        parts.push(
          <Link key={`l${key++}`} href={href} className={linkClass}>
            {label}
          </Link>,
        )
      } else {
        parts.push(
          <a key={`a${key++}`} href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
            {label}
          </a>,
        )
      }
      lastIndex = linkRegex.lastIndex
    }
    pushText(text.slice(lastIndex))
    return parts
  }

  return (
    <>
      {/* ── JSON-LD ─────────────────────────────────────────────────────── */}
      <SchemaScript schema={articleJsonLd} />
      <SchemaScript schema={breadcrumbJsonLd} />
      {faqJsonLd && <SchemaScript schema={faqJsonLd} />}

      {/* Header */}
      <section className="wood-texture section-padding">
        <div className="container-content">
          <FadeUp>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-body text-xs font-semibold tracking-[0.12em] uppercase text-cream/60 hover:text-accent transition-colors duration-150 mb-8"
            >
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d="M10 6H2M5 2L1 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to blog
            </Link>
            <p className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
              {new Date(post.date).toLocaleDateString('en-LK', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
              {post.lastUpdated && post.lastUpdated !== post.date && (
                <span className="text-cream/50 ml-3">
                  · Updated{' '}
                  {new Date(post.lastUpdated).toLocaleDateString('en-LK', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              )}
              <span className="text-cream/50 ml-3">· By {authorDisplayName}</span>
            </p>
            <h1 className="font-display text-display-lg text-cream font-semibold leading-tight max-w-3xl">
              {post.title}
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding cream-texture">
        <div className="container-content">
          <FadeUp>
            <div className="max-w-2xl">
              {paragraphs.map((line, i) => {
                if (line.startsWith('<')) {
                  return (
                    <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
                  )
                }
                if (line.startsWith('### ')) {
                  return (
                    <h3 key={i} className="font-display text-lg font-semibold text-primary mt-10 mb-3">
                      {line.replace('### ', '')}
                    </h3>
                  )
                }
                if (line.startsWith('## ')) {
                  return (
                    <h2 key={i} className="font-display text-2xl font-semibold text-primary mt-12 mb-4 pt-4 border-t border-warm-gray">
                      {line.replace('## ', '')}
                    </h2>
                  )
                }
                if (line.startsWith('- ')) {
                  return (
                    <li key={i} className="flex items-start gap-3 mb-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0 mt-2" />
                      <span className="font-body text-sm text-charcoal/70 leading-relaxed">
                        {renderInline(line.replace('- ', ''))}
                      </span>
                    </li>
                  )
                }
                return (
                  <p key={i} className="font-body text-sm text-charcoal/70 leading-relaxed mb-5">
                    {renderInline(line)}
                  </p>
                )
              })}
              <div className="mt-12 pt-6 border-t border-warm-gray">
                <p className="font-body text-xs text-charcoal/40">
                  Published{' '}
                  {new Date(post.date).toLocaleDateString('en-LK', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  {post.lastUpdated && post.lastUpdated !== post.date && (
                    <>
                      {' · Last reviewed '}
                      {new Date(post.lastUpdated).toLocaleDateString('en-LK', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </>
                  )}
                  {` · By ${authorDisplayName}`}
                </p>
              </div>

              {/* Author bio — E-E-A-T signal for search and answer engines */}
              <div className="mt-8 flex items-start gap-4 bg-warm-gray/30 border border-warm-gray p-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-lg font-semibold text-cream select-none">
                    {author.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-primary">
                    {authorDisplayName}
                    <span className="font-body font-normal text-charcoal/50">
                      {' · '}
                      {author.jobTitle}, CeyPall (Pvt) Ltd
                    </span>
                  </p>
                  <p className="mt-1.5 font-body text-sm text-charcoal/70 leading-relaxed">
                    {author.bio}
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="container-content flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl text-charcoal">Need ISPM 15-certified pallets?</h3>
            <p className="font-body text-sm text-charcoal/90 mt-1">
              Certified, IPPC-stamped, and delivered island-wide across Sri Lanka.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-accent font-body font-semibold text-sm px-6 py-3 transition-colors duration-200 flex-shrink-0"
          >
            Request a quote →
          </Link>
        </div>
      </section>
    </>
  )
}
