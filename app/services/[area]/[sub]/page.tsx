import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import CaseCard from '@/components/ui/CaseCard'
import { serviceAreas } from '@/content/services'
import { cases } from '@/content/cases'
import type { Metadata } from 'next'

interface Props {
  params: { area: string; sub: string }
}

export async function generateStaticParams() {
  const params: { area: string; sub: string }[] = []
  for (const area of serviceAreas) {
    for (const sub of area.subServices) {
      params.push({ area: area.area, sub: sub.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = serviceAreas.find((a) => a.area === params.area)
  const sub = area?.subServices.find((s) => s.slug === params.sub)
  if (!sub) return {}
  return { title: `${sub.title} — ${area!.title}`, description: sub.description }
}

export default function SubServicePage({ params }: Props) {
  const area = serviceAreas.find((a) => a.area === params.area)
  if (!area) notFound()

  const sub = area.subServices.find((s) => s.slug === params.sub)
  if (!sub) notFound()

  const relatedCases = cases.filter((c) =>
    c.tags.some((t) => area.relatedCaseTags.includes(t)),
  )

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }} />
        <div className="section-wrapper relative z-10">
          <Link
            href={`/services/${area.area}`}
            className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors"
          >
            <ChevronLeft size={14} /> {area.title}
          </Link>
          <div className="eyebrow-light mb-3">Sub-service</div>
          <h1 className="text-h1 font-gilroy font-700 text-white max-w-2xl mb-5">
            {sub.title}
          </h1>
          <p className="text-lead text-white/60 max-w-xl mb-8">{sub.description}</p>
          <Link href="/contact" className="btn-primary">
            Discuss this service <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="eyebrow mb-3">Specifically for</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-5">Who needs this</h2>
              <ul className="space-y-3">
                {sub.whoNeedsThis.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-dark/80 text-sm leading-relaxed">
                    <CheckCircle2 size={16} className="text-teal flex-shrink-0 mt-0.5" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-3">Deliverables</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-5">What we deliver</h2>
              <ul className="space-y-3">
                {sub.delivers.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-dark/80 text-sm leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue mt-2 flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedCases.length > 0 && (
        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <div className="eyebrow mb-3">Related work</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">Case studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedCases.slice(0, 3).map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to parent */}
      <section className="bg-white py-10">
        <div className="section-wrapper flex items-center justify-between">
          <Link href={`/services/${area.area}`} className="btn-outline-dark">
            <ChevronLeft size={14} /> Back to {area.title}
          </Link>
          <Link href="/contact" className="btn-primary">
            Discuss this service <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
