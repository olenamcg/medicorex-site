import Link from 'next/link'
import { ArrowRight, Linkedin, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder'
import { getAllBlogPosts } from '@/lib/fetch'
import { formatDate, readingTime } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Founder's Blog — Olena Chernenko",
  description: 'Analytical column by Olena Chernenko on healthcare systems, MedTech, investment, and Ukrainian health reform.',
}

const categories = ['All', 'Healthcare Systems', 'MedTech & AI', 'Investment in Healthcare', 'Ukraine', 'Policy & Reform']

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Founder&#39;s Blog</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">Analytical perspective</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Healthcare strategy, MedTech dynamics, and the realities of health system reform — from the desk of Olena Chernenko.
          </p>
        </div>
      </section>

      {/* Author block */}
      <section className="bg-offwhite border-b border-gray-100 py-8">
        <div className="section-wrapper">
          <div className="flex items-center gap-5">
            <PhotoPlaceholder size="md" className="flex-shrink-0" />
            <div>
              <p className="font-gilroy font-700 text-navy text-lg">Olena Chernenko</p>
              <p className="text-dark/60 text-sm">Founder &amp; Director, Medicorex · Healthcare Strategist</p>
              <a
                href="https://linkedin.com/in/olena-chernenko"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue text-sm font-gilroy font-600 mt-1 hover:underline"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-lg text-sm font-gilroy font-600 border border-gray-200 text-dark/60 hover:border-blue hover:text-blue transition-all"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {blogPosts.map((post) => {
              const mins = readingTime(post.body)
              return (
                <article key={post.slug} className="card group hover:border-blue/30">
                  <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                    <div className="md:w-64 flex-shrink-0">
                      <div className="w-full h-40 rounded-xl bg-gradient-to-br from-navy to-blue/60 flex items-center justify-center">
                        <span className="text-white/30 text-xs font-gilroy font-600">Cover image</span>
                      </div>
                    </div>
                    <div className="flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="tag-blue">{post.category}</span>
                        <span className="text-dark/40 text-xs flex items-center gap-1">
                          <Clock size={11} /> {mins} min read
                        </span>
                        <span className="text-dark/40 text-xs">{formatDate(post.publishedAt)}</span>
                      </div>
                      <h2 className="font-gilroy font-700 text-navy text-xl mb-2 group-hover:text-blue transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <PhotoPlaceholder size="sm" className="w-7 h-7 rounded-full" />
                          <span className="text-xs font-gilroy font-600 text-dark/50">Olena Chernenko</span>
                        </div>
                        <Link href={`/blog/${post.slug}`} className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all">
                          Read <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
