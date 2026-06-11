import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import ConfidentialBadge from '@/components/ui/ConfidentialBadge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CheckEye — AI Retinal Screening',
  description: 'CheckEye AI-powered diabetic retinopathy detection pilot in the MENA region — structured and supported by Medicorex.',
}

const roadmapPhases = [
  { phase: '01', title: 'Site selection & partner identification', status: 'Completed' },
  { phase: '02', title: 'Protocol design & regulatory mapping', status: 'Completed' },
  { phase: '03', title: 'Academic institution partnership', status: 'Completed' },
  { phase: '04', title: 'Pilot screening — initial cohort', status: 'Active' },
  { phase: '05', title: 'Data analysis & publication', status: 'Upcoming' },
  { phase: '06', title: 'Scale-up to additional sites', status: 'Upcoming' },
]

const yieldData = [
  { metric: 'Target screening volume', value: '2,000+', note: 'Initial pilot cohort' },
  { metric: 'Estimated DR detection rate', value: '8–15%', note: 'Based on regional prevalence data' },
  { metric: 'Time per screen', value: '<5 min', note: 'Including image capture and AI analysis' },
  { metric: 'Specialist review required', value: 'Borderline cases only', note: 'Automated triage' },
]

export default function CheckEyePage() {
  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }} />
        <div className="section-wrapper relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="tag bg-teal/20 text-teal">Active pilot</span>
            <span className="tag bg-white/10 text-white/60">MENA Region</span>
            <ConfidentialBadge />
          </div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-3 max-w-2xl">
            CheckEye · AI Diabetic Retinopathy Detection
          </h1>
          <p className="text-teal font-gilroy font-600 text-lg mb-5 italic">
            Preventable blindness, detected at scale
          </p>
          <p className="text-lead text-white/60 max-w-2xl mb-8">
            Structuring and piloting an AI-based diabetic retinopathy screening programme in the MENA region, in partnership with an academic institution. Medicorex leads advisory, pilot design, and partner coordination.
          </p>
          <Link href="/contact" className="btn-primary">
            Partner with us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-offwhite section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="eyebrow mb-3">The problem</div>
              <h2 className="text-h2 font-gilroy font-700 text-navy mb-5">Preventable blindness at epidemic scale</h2>
              <p className="text-dark/70 leading-relaxed mb-4">
                Diabetic retinopathy (DR) is the leading cause of preventable blindness among working-age adults globally. In the MENA region, diabetes prevalence is among the highest in the world — and specialist ophthalmology coverage is critically insufficient to screen at the required volume.
              </p>
              <p className="text-dark/70 leading-relaxed">
                The result: the majority of DR cases are detected late, when vision loss has already occurred. Earlier detection at primary care or community level would dramatically improve outcomes — but requires a scalable, low-cost screening solution that does not depend on specialist availability.
              </p>
            </div>
            <div>
              <div className="eyebrow mb-3">The solution</div>
              <h2 className="text-h2 font-gilroy font-700 text-navy mb-5">AI-powered screening, primary care deployment</h2>
              <p className="text-dark/70 leading-relaxed mb-4">
                CheckEye is an AI-powered retinal imaging and analysis system capable of detecting DR with high sensitivity at primary care level — without requiring a specialist. The technology enables volume screening previously impossible outside specialist settings.
              </p>
              <ul className="space-y-2">
                {['Operates at primary care level', 'Sub-5 minute screen including AI analysis', 'Automated triage — specialist review for borderline cases only', 'CE-pathway regulatory strategy in progress'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-dark/80 text-sm">
                    <CheckCircle2 size={15} className="text-teal flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Yield table */}
      <section className="bg-white section-py-sm">
        <div className="section-wrapper">
          <div className="eyebrow mb-3">Pilot yield</div>
          <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">Expected parameters</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {yieldData.map((row) => (
              <div key={row.metric} className="bg-offwhite rounded-xl p-5 border border-gray-100">
                <p className="font-gilroy font-900 text-navy text-2xl mb-1">{row.value}</p>
                <p className="font-gilroy font-700 text-dark/80 text-sm mb-1">{row.metric}</p>
                <p className="text-dark/40 text-xs">{row.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-offwhite section-py">
        <div className="section-wrapper">
          <div className="eyebrow mb-3">Roadmap</div>
          <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">6-phase scale-up plan</h2>
          <div className="space-y-3">
            {roadmapPhases.map((p) => (
              <div key={p.phase} className="flex items-center gap-5 bg-white rounded-xl border border-gray-100 p-5">
                <span className="font-gilroy font-900 text-navy/20 text-2xl w-10 flex-shrink-0">{p.phase}</span>
                <div className="flex-1">
                  <p className="font-gilroy font-700 text-navy">{p.title}</p>
                </div>
                <span className={`tag ${
                  p.status === 'Completed' ? 'bg-green-50 text-green-700 border border-green-200' :
                  p.status === 'Active'    ? 'bg-teal/10 text-teal border border-teal/20' :
                  'bg-gray-100 text-gray-500 border border-gray-200'
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock
        heading="Interested in partnering on CheckEye?"
        subtext="We are seeking clinical co-investigators, institutional partners, and qualified investors for scale-up."
        primaryLabel="Request Details"
        primaryHref="/contact"
        secondaryLabel="View opportunity"
        secondaryHref="/opportunities"
        dark
      />
      <Footer />
    </>
  )
}
