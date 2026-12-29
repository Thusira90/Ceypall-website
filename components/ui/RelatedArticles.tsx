import { getBlogPost } from '@/lib/blog'
import { RelatedLinks, type RelatedLink } from '@/components/ui/RelatedLinks'

/**
 * Links a service or tool page to the blog guides on the same topic. Most
 * posts had a single in-content link pointing at them, and Search Console
 * listed nine as "Crawled - currently not indexed": linking them from the
 * pages Google already ranks tells it they matter and how they fit together.
 */
export function RelatedArticles({ slugs, className = 'section-padding' }: { slugs: string[]; className?: string }) {
  const links: RelatedLink[] = slugs.map((slug) => {
    const post = getBlogPost(slug)
    // Fail the build rather than ship a dead link if a slug is renamed.
    if (!post) throw new Error(`RelatedArticles: no blog post "${slug}"`)
    return { href: `/blog/${post.slug}`, title: post.title, description: post.description }
  })
  return <RelatedLinks links={links} eyebrow="From the blog" title="Guides on this topic" className={className} />
}
