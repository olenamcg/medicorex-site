import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import ConfidentialBadge from '@/components/ui/ConfidentialBadge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Stethophone — AI Cardiac Screening',
  description: 'Stethophone AI valvular heart disease screening pilot in Cyprus — supported by Medicorex.',
}

export default function StethophonePage() {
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
            <span className="tag bg-gold/20 text-gold">Pilot initiation</span>
            <span className="tag bg-white/10 text-white/60">Cyprus</span>
            <ConfidentialBadge />
          </div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-3 max-w-2xl">
            Stethophone · AI Valvular Heart Disease Screening
          </h1>
          <p className="text-gold font-gilroy font-600 text-lg mb-5 italic">
            Cardiac diagnosis, democratised
          </p>
          <p className="text-lead text-white/60 max-w-2xl mb-8">
            Designing and initiating a population-level screening pilot for valvular heart disease using AI-powered digital stethoscope technology at primary care level in Cyprus. Ethics submission in preparation.
          </p>
          <Link href="/contact" className="btn-primary">
            Discuss co-investigation <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="eyebrow mb-3">The problem</div>
              <h2 className="text-h2 font-gilroy font-700 text-navy mb-5">Valvular disease: diagnosed late, treated late</h2>
              <p className="text-dark/70 leading-relaxed mb-4">
                Valvular heart disease affects approximately 2.5% of the general population but is frequently undiagnosed until late symptomatic stages. Standard auscultation requires specialist skill — creating a bottleneck at primary care that delays detection by years.
              </p>
              <p className="text-dark/70 leading-relaxed">
                In Cyprus, an ageing population with high cardiovascular risk creates a substantial unmet screening need. A scalable primary care solution that enables earlier detection would significantly reduce late-stage morbidity and treatment costs.
              </p>
            </div>
            <div>
              <div className="eyebrow mb-3">The technology</div>
              <h2 className="text-h2 font-gilroy font-700 text-navy mb-5">AI-powered auscultation at primary care</h2>
              <p className="text-dark/70 leading-relaxed mb-4">
                Stethophone technology uses AI analysis of cardiac auscultation recordings to detect valvular abnormalities with high sensitivity — without requiring specialist interpretation. The device integrates with standard smartphones and is deployable at primary care level.
              </p>
              <ul className="space-y-2">
                {[
                  'Smartphone-integrated digital stethoscope',
                  'AI detection of valvular abnormalities',
                  'Primary care deployment — no specialist required',
                  'Referral trigger for confirmed cases',
                  'Data capture for population-level analysis',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-dark/80 text-sm">
                    <CheckCircle2 size={15} className="text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite section-py-sm">
        <div className="section-wrapper">
          <div className="eyebrow mb-3">Cyprus pilot status</div>
          <h2 className="text-h2 font-gilroy font-700 text-navy mb-6">Current progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Co-investigator partnership', status: 'Established', note: 'Clinical co-investigator engaged' },
              { title: 'Regulatory requirements', status: 'Mapped', note: 'Cyprus national review completed' },
              { title: 'Ethics submission', status: 'In preparation', note: 'Target: Q3 2025' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-gray-100 p-5">
                <p className="font-gilroy font-700 text-navy mb-2">{item.title}</p>
                <span className={`tag text-xs mb-2 inline-block ${
                  item.status === 'Established' || item.status === 'Mapped'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  {item.status}
                </span>
                <p className="text-dark/50 text-xs">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock
        heading="Interested in clinical co-investigation?"
        subtext="We are seeking a cardiology or primary care clinical co-investigator with Cyprus connections or interest in cross-border pilot design."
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
