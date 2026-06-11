import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder'
import CTABlock from '@/components/ui/CTABlock'
import { getAllConsultants } from '@/lib/fetch'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Consultants & Experts',
  description: 'Meet the team behind Medicorex and MedCapitalGroup — healthcare advisors with deep expertise across MedTech, public health, and medical business.',
}

export default async function ConsultantsPage() {
  const consultants = await getAllConsultants()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal" />
        <div className="section-wrapper relative z-10">
          <div className="eyebrow-light mb-4">Team</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4 max-w-2xl">
            Consultants &amp; Experts
          </h1>
          <p className="text-lead text-white/60 max-w-xl">
            Healthcare advisors with direct operational and analytical experience — not generalists, but specialists who have worked inside the systems they advise.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {consultants.map((c) => (
              <Link
                key={c.slug}
                href={`/consultants/${c.slug}`}
                className="card group hover:border-blue/30 p-6 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  {c.photo ? (
                    <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                      <Image
                        src={c.photo}
                        alt={c.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <PhotoPlaceholder size="md" className="flex-shrink-0" />
                  )}
                  <div>
                    <h3 className="font-gilroy font-700 text-navy group-hover:text-blue transition-colors">
                      {c.name}
                    </h3>
                    <p className="text-dark/50 text-sm">{c.role}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
                  {c.expertise.slice(0, 4).map((e) => (
                    <span key={e} className="tag-gray text-xs">{e}</span>
                  ))}
                  {c.expertise.length > 4 && (
                    <span className="tag-gray text-xs">+{c.expertise.length - 4}</span>
                  )}
                </div>

                <span className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  View profile <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABlock
        heading="Need a specific expertise?"
        subtext="Our extended network covers all major healthcare verticals. Get in touch and we'll match you with the right advisor."
        primaryLabel="Contact us"
        primaryHref="/contact"
        dark
      />
      <Footer />
    </>
  )
}
