import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import OpportunityCard from '@/components/ui/OpportunityCard'
import { getAllOpportunities } from '@/lib/fetch'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Active Opportunities',
  description: 'Active investment and partnership opportunities in healthcare — MedTech pilots, co-development, and institutional initiatives.',
}

export default async function OpportunitiesPage() {
  const opportunities = await getAllOpportunities()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Active initiatives</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4 max-w-2xl">
            Investment &amp; Partnership Opportunities
          </h1>
          <p className="text-lead text-white/60 max-w-xl">
            Active projects and initiatives seeking strategic partners, co-investors, or institutional backing. Full information is form-gated and provided following verification.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {opportunities.map((opp) => (
              <OpportunityCard key={opp.slug} opp={opp} />
            ))}
          </div>

          {/* Legal disclaimer */}
          <div className="bg-offwhite border border-gray-200 rounded-xl p-6">
            <p className="text-xs text-dark/50 leading-relaxed">
              <strong className="font-gilroy font-700 text-dark/70">Disclaimer:</strong> This section presents active initiatives for informational purposes only and does not constitute a public offer or investment solicitation under applicable law. Detailed project information, financial parameters, and terms are provided exclusively following verification of the requesting party and execution of appropriate confidentiality documentation. Medicorex acts as an advisory intermediary and does not provide investment advice.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
