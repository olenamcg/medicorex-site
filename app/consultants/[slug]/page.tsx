import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, Linkedin, Mail } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder'
import CTABlock from '@/components/ui/CTABlock'
import CaseCard from '@/components/ui/CaseCard'
import { getAllConsultants, getConsultantBySlug, getAllCases } from '@/lib/fetch'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const consultants = await getAllConsultants()
  return consultants.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getConsultantBySlug(params.slug)
  if (!c) return {}
  return { title: `${c.name} — ${c.role}` }
}

export default async function ConsultantPage({ params }: Props) {
  const consultant = await getConsultantBySlug(params.slug)
  if (!consultant) notFound()

  const allCases = await getAllCases()
  const selectedCases = allCases.filter((c) =>
    consultant.selectedCases?.includes(c.slug),
  )

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <Link href="/consultants" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> Team
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-8">
            {consultant.photo ? (
              <div className="relative w-48 h-48 flex-shrink-0 rounded-2xl overflow-hidden">
                <Image
                  src={consultant.photo}
                  alt={consultant.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <PhotoPlaceholder size="xl" className="flex-shrink-0" />
            )}
            <div>
              {consultant.isFounder && (
                <span className="tag-teal mb-3 inline-block">Founder &amp; Director</span>
              )}
              <h1 className="text-h1 font-gilroy font-700 text-white mb-1">{consultant.name}</h1>
              <p className="text-white/60 text-lg mb-4">{consultant.role}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {consultant.expertise.map((e) => (
                  <span key={e} className="tag bg-white/10 text-white/70">{e}</span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {consultant.linkedIn && (
                  <a
                    href={consultant.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline inline-flex items-center gap-2 text-sm px-4 py-2"
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                )}
                <Link href="/contact" className="btn-primary text-sm px-4 py-2 inline-flex items-center gap-2">
                  <Mail size={14} /> Get in touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 prose-advisory">
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-5">Biography</h2>
              {consultant.bio.split('\n\n').map((para, i) => (
                <p key={i} className="mb-4 text-dark/80 leading-relaxed">{para.trim()}</p>
              ))}
            </div>

            <aside>
              <div className="card p-5 sticky top-24">
                <h3 className="font-gilroy font-700 text-navy text-sm mb-4">Key expertise</h3>
                <div className="flex flex-wrap gap-1.5">
                  {consultant.expertise.map((e) => (
                    <span key={e} className="tag-blue text-xs">{e}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {selectedCases.length > 0 && (
        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <div className="eyebrow mb-3">Work</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">Selected cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {selectedCases.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock heading={`Work with ${consultant.name.split(' ')[0]}`} primaryLabel="Request a Call" />
      <Footer />
    </>
  )
}
