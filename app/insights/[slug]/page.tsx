import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import { getAllInsights, getInsightBySlug } from '@/lib/fetch'
import { formatDate, readingTime } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const insights = await getAllInsights()
  return insights.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ins = await getInsightBySlug(params.slug)
  if (!ins) return {}
  return { title: ins.title, description: ins.excerpt }
}

export default async function InsightPage({ params }: Props) {
  const ins = await getInsightBySlug(params.slug)
  if (!ins) notFound()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-16">
        <div className="section-wrapper">
          <Link href="/insights" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> Insights
          </Link>
          <span className="tag-teal mb-4 inline-block">{ins.category}</span>
          <h1 className="text-h1 font-gilroy font-700 text-white max-w-3xl">{ins.title}</h1>
          <p className="text-white/40 text-sm mt-3">{ins.author} · {formatDate(ins.publishedAt)} · {readingTime(ins.body)} min read</p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper max-w-prose-lg">
          <div className="prose-advisory">
            {ins.body.split('\n\n').map((para, i) => (
              <p key={i} className="mb-4 text-dark/80 leading-relaxed">{para.trim()}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-1.5">
            {ins.tags.map((t) => <span key={t} className="tag-gray">{t}</span>)}
          </div>
        </div>
      </section>

      <CTABlock heading="Questions about this research?" primaryLabel="Contact us" primaryHref="/contact" dark />
      <Footer />
    </>
  )
}
