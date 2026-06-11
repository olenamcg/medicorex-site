import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BrandBadge from '@/components/ui/BrandBadge'
import ConfidentialBadge from '@/components/ui/ConfidentialBadge'
import CTABlock from '@/components/ui/CTABlock'
import { getAllCases, getCaseBySlug } from '@/lib/fetch'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const cases = await getAllCases()
  return cases.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaseBySlug(params.slug)
  if (!c) return {}
  return { title: c.title, description: c.teaser }
}

export default async function CasePage({ params }: Props) {
  const c = await getCaseBySlug(params.slug)
  if (!c) notFound()

  const isNDA = c.status === 'Under NDA'

  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-28 pb-0 overflow-hidden bg-navy min-h-[420px] flex flex-col">
        {c.heroImage && (
          <>
            <Image
              src={c.heroImage}
              alt={c.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-navy/70" />
          </>
        )}
        {!c.heroImage && (
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '48px 48px',
          }} />
        )}

        <div className="section-wrapper relative z-10 pt-6 pb-16 flex-1 flex flex-col justify-end">
          <Link href="/cases" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> All cases
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <BrandBadge brand={c.brand} />
            <span className="tag bg-white/10 text-white/70">{c.status}</span>
            {isNDA && <ConfidentialBadge />}
            <span className="tag-gray bg-white/10 text-white/50">{c.year}</span>
          </div>

          <h1 className="text-h1 font-gilroy font-700 text-white max-w-3xl mb-4">
            {isNDA ? `Confidential Engagement — ${c.projectType}` : c.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="tag bg-white/10 text-white/60">{c.region}</span>
            <span className="tag bg-white/10 text-white/60">{c.projectType}</span>
            {c.medicalField && <span className="tag bg-teal/20 text-teal">{c.medicalField}</span>}
          </div>

          <p className="text-lead text-white/70 max-w-2xl">
            {isNDA
              ? `Confidential engagement — ${c.projectType}, ${c.region}, ${c.year}. Scope and outcomes available upon request following verification.`
              : c.teaser}
          </p>
        </div>
      </section>

      {isNDA ? (
        <section className="bg-white section-py">
          <div className="section-wrapper max-w-prose-lg">
            <div className="card p-10 text-center">
              <ConfidentialBadge className="mb-6" />
              <h2 className="font-gilroy font-700 text-navy text-xl mb-3">Details available upon request</h2>
              <p className="text-dark/60 mb-6">
                This engagement is covered by a non-disclosure agreement. We can share scope, methodology, and outcomes with qualified enquirers following verification.
              </p>
              <Link href="/contact" className="btn-primary inline-flex">
                Request information <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white section-py">
          <div className="section-wrapper">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 prose-advisory space-y-10">
                {c.context && (
                  <div>
                    <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Context</h2>
                    <p>{c.context}</p>
                  </div>
                )}
                {c.challenge && (
                  <div>
                    <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Challenge</h2>
                    <p>{c.challenge}</p>
                  </div>
                )}
                {c.approach && (
                  <div>
                    <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Approach</h2>
                    <p>{c.approach}</p>
                  </div>
                )}
                {c.deliverables && c.deliverables.length > 0 && (
                  <div>
                    <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Deliverables</h2>
                    <ul className="list-disc pl-5 space-y-1">
                      {c.deliverables.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                  </div>
                )}
                {c.outcome && (
                  <div className="bg-teal/5 border border-teal/20 rounded-xl p-6">
                    <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Outcome</h2>
                    <p>{c.outcome}</p>
                  </div>
                )}
              </div>

              <aside className="space-y-6">
                <div className="card p-5">
                  <h3 className="font-gilroy font-700 text-navy text-sm mb-3">Case details</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between"><dt className="text-dark/40">Brand</dt><dd className="font-gilroy font-600">{c.brand}</dd></div>
                    <div className="flex justify-between"><dt className="text-dark/40">Region</dt><dd className="font-gilroy font-600">{c.region}</dd></div>
                    <div className="flex justify-between"><dt className="text-dark/40">Type</dt><dd className="font-gilroy font-600">{c.projectType}</dd></div>
                    {c.medicalField && <div className="flex justify-between"><dt className="text-dark/40">Specialty</dt><dd className="font-gilroy font-600">{c.medicalField}</dd></div>}
                    <div className="flex justify-between"><dt className="text-dark/40">Period</dt><dd className="font-gilroy font-600">{c.year}</dd></div>
                    <div className="flex justify-between"><dt className="text-dark/40">Status</dt><dd className="font-gilroy font-600">{c.status}</dd></div>
                  </dl>
                </div>

                {c.website && (
                  <div className="card p-5">
                    <h3 className="font-gilroy font-700 text-navy text-sm mb-3">Website</h3>
                    <a href={c.website} target="_blank" rel="noopener noreferrer"
                      className="text-blue text-sm font-gilroy font-600 hover:underline break-all">
                      {c.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}

                {c.relatedServices && c.relatedServices.length > 0 && (
                  <div className="card p-5">
                    <h3 className="font-gilroy font-700 text-navy text-sm mb-3">Related services</h3>
                    <ul className="space-y-2">
                      {c.relatedServices.map((s) => (
                        <li key={s}>
                          <Link href={`/services/${s}`} className="text-blue text-sm font-gilroy font-600 hover:underline">
                            {s.split('/').pop()?.replace(/-/g, ' ')}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
      )}

      <CTABlock heading="Similar challenge? Let's talk." />
      <Footer />
    </>
  )
}
