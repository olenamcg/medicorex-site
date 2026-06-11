import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, Linkedin, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder'
import PhotoLightbox from '@/components/ui/PhotoLightbox'
import LanguageToggle from '@/components/ui/LanguageToggle'
import CTABlock from '@/components/ui/CTABlock'
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/fetch'
import { formatDate, readingTime } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const allPosts = await getAllBlogPosts()
  const related = allPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2)
  const mins = readingTime(post.body)
  const hasBilingual = !!(post.bodyEn && post.bodyEn.trim())
  const hasPhotos = !!(post.photos && post.photos.length > 0)

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-16 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal" />
        <div className="section-wrapper relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-teal">{post.category}</span>
            {post.tags.slice(0, 2).map((t) => (
              <span key={t} className="tag bg-white/10 text-white/60">{t}</span>
            ))}
            <span className="text-white/40 text-sm flex items-center gap-1">
              <Clock size={13} /> {mins} min read
            </span>
            <span className="text-white/40 text-sm">{formatDate(post.publishedAt)}</span>
          </div>
          <h1 className="text-h1 font-gilroy font-700 text-white max-w-3xl">{post.title}</h1>
          {post.excerpt && (
            <p className="text-lead text-white/60 max-w-2xl mt-4">{post.excerpt}</p>
          )}
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Article body */}
            <article className="lg:col-span-3">
              {/* Author byline */}
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                <PhotoPlaceholder size="sm" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-gilroy font-700 text-navy text-sm">Olena Chernenko</p>
                  <p className="text-dark/50 text-xs">Founder &amp; CEO, MediCorexGroup</p>
                </div>
                <a
                  href="https://www.linkedin.com/in/olena-chernenko-064317160/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-blue/60 hover:text-blue transition-colors"
                >
                  <Linkedin size={16} />
                </a>
              </div>

              {/* Photos after byline */}
              {hasPhotos && <PhotoLightbox photos={post.photos!} />}

              {/* Body — bilingual toggle or plain */}
              {hasBilingual ? (
                <LanguageToggle
                  bodyUk={post.body}
                  bodyEn={post.bodyEn!}
                  excerptUk={post.excerpt}
                  excerptEn={post.excerptEn}
                />
              ) : (
                <div className="prose-advisory">
                  {post.body.split('\n\n').map((para, i) => (
                    <p key={i} className="mb-4 text-dark/80 leading-relaxed">{para.trim()}</p>
                  ))}
                </div>
              )}

              {/* Share */}
              <div className="mt-10 pt-8 border-t border-gray-100 flex items-center gap-4">
                <span className="text-sm font-gilroy font-700 text-dark/40">Share:</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://medicorex.com/blog/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark text-xs px-3 py-1.5 flex items-center gap-1.5"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
              <div className="border border-gray-100 p-5">
                <h3 className="font-gilroy font-700 text-navy text-sm mb-3">Topics</h3>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((t) => (
                    <span key={t} className="tag-gray text-xs">{t}</span>
                  ))}
                </div>
                {hasBilingual && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-dark/40 font-gilroy font-600">Available in: UK · EN</p>
                  </div>
                )}
              </div>

              {related.length > 0 && (
                <div className="border border-gray-100 p-5">
                  <h3 className="font-gilroy font-700 text-navy text-sm mb-4">Related posts</h3>
                  <ul className="space-y-3">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/blog/${r.slug}`} className="text-sm font-gilroy font-600 text-navy hover:text-blue transition-colors">
                          {r.title}
                        </Link>
                        <p className="text-xs text-dark/40 mt-0.5">{formatDate(r.publishedAt)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTABlock
        heading="Have a question? Let us talk."
        subtext="If this piece raised a question about your specific situation, we are happy to have a direct conversation."
        primaryLabel="Get in touch"
        primaryHref="/contact"
        dark
      />
      <Footer />
    </>
  )
}
