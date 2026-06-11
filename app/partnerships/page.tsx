import { ExternalLink } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getAllPartners } from '@/lib/fetch'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Partners',
  description: 'Associations, technology partners, academic collaborators, and ecosystem partners of Medicorex and MedCapitalGroup.',
}

const partnerTypes = [
  'Ecosystem partners',
  'Technology partners',
  'Academic partners',
  'Associations & memberships',
] as const

export default async function PartnershipsPage() {
  const partners = await getAllPartners()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Partners</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">Our network</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Associations, technology partners, academic collaborators, and institutional relationships.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper space-y-14">
          {partnerTypes.map((type) => {
            const group = partners.filter((p) => p.type === type)
            if (group.length === 0) return null
            return (
              <div key={type}>
                <div className="eyebrow mb-4">{type}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.map((p) => (
                    <div key={p.name} className="card p-5">
                      <div className="h-14 bg-offwhite rounded-lg flex items-center justify-center mb-4 border border-gray-100">
                        <span className="font-gilroy font-700 text-dark/50 text-sm">{p.name}</span>
                      </div>
                      <p className="text-dark/60 text-sm leading-relaxed mb-3">{p.description}</p>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue text-xs font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          Website <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <Footer />
    </>
  )
}
