import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getAllInsights } from '@/lib/fetch'
import { formatDate, readingTime } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Insights & Publications',
  description: 'Analytical materials, whitepapers, and research from the Medicorex team covering healthcare markets, policy, and technology.',
}

export default async function InsightsPage() {
  const insights = await getAllInsights()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Insights</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">Analytical publications</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Healthcare market analysis, policy briefings, and research — from the Medicorex team.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((ins) => {
              const mins = readingTime(ins.body)
              return (
                <article key={ins.slug} className="card group hover:border-blue/30">
                  <div className="p-6 flex flex-col h-full">
                    <div className="h-36 rounded-xl bg-gradient-to-br from-navy/80 to-blue/40 mb-5 flex items-end p-4">
                      <span className="tag-blue text-xs">{ins.category}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-2 text-xs text-dark/40">
                      <span className="flex items-center gap-1"><Clock size={11} /> {mins} min read</span>
                      <span>{formatDate(ins.publishedAt)}</span>
                      <span>{ins.author}</span>
                    </div>
                    <h2 className="font-gilroy font-700 text-navy text-base mb-2 group-hover:text-blue transition-colors">
                      {ins.title}
                    </h2>
                    <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-4">{ins.excerpt}</p>
                    <Link href={`/insights/${ins.slug}`} className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all mt-auto">
                      Read <ArrowRight size={13} />
                    </Link>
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
