'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TestimonialCard from '@/components/ui/TestimonialCard'
import type { Testimonial } from '@/content/testimonials'

type SortOrder = 'newest' | 'oldest'

export default function TestimonialsPageClient({ testimonials }: { testimonials: Testimonial[] }) {
  const [sort, setSort] = useState<SortOrder>('newest')

  const sorted = [...testimonials].sort((a, b) => {
    return sort === 'newest'
      ? new Date(b.date).getTime() - new Date(a.date).getTime()
      : new Date(a.date).getTime() - new Date(b.date).getTime()
  })

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Testimonials</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">What clients say</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Only identified testimonials are published. Source is verified for each entry.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">

          {/* Sort control */}
          <div className="flex items-center gap-2 mb-8">
            <span className="text-sm text-dark/40 font-gilroy font-600">Sort by date:</span>
            <button
              onClick={() => setSort('newest')}
              className={`px-3 py-1.5 rounded-lg text-sm font-gilroy font-600 border transition-all ${
                sort === 'newest' ? 'bg-blue text-white border-blue' : 'bg-white text-dark border-gray-200 hover:border-blue/40'
              }`}
            >
              Newest first
            </button>
            <button
              onClick={() => setSort('oldest')}
              className={`px-3 py-1.5 rounded-lg text-sm font-gilroy font-600 border transition-all ${
                sort === 'oldest' ? 'bg-blue text-white border-blue' : 'bg-white text-dark border-gray-200 hover:border-blue/40'
              }`}
            >
              Oldest first
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {sorted.map((t) => (
              <TestimonialCard key={t.slug} t={t} />
            ))}
          </div>

          <div className="bg-offwhite rounded-2xl border border-gray-100 p-8 max-w-2xl mx-auto text-center">
            <h3 className="font-gilroy font-700 text-navy text-lg mb-2">Submit a testimonial</h3>
            <p className="text-dark/60 text-sm mb-4">
              Testimonials are reviewed and verified before publication. Only identified feedback with name, role, and company will be published.
            </p>
            <a href="/contact" className="btn-outline-dark inline-flex">Submit feedback</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
