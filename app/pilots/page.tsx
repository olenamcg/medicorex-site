import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pilot Initiatives',
  description: 'Active MedTech pilot programmes — CheckEye AI retinal screening and Stethophone cardiac auscultation.',
}

export default function PilotsPage() {
  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Active pilots</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">Pilot initiatives</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Active MedTech pilot programmes structured and supported by Medicorex.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                href: '/pilots/checkeye',
                title: 'CheckEye',
                subtitle: 'AI Diabetic Retinopathy Detection',
                region: 'MENA Region',
                status: 'Active pilot',
                statusColor: 'bg-teal/10 text-teal',
                desc: 'AI-powered retinal screening for diabetic retinopathy at primary care level, in partnership with an academic institution.',
              },
              {
                href: '/pilots/stethophone',
                title: 'Stethophone',
                subtitle: 'AI Valvular Heart Disease Screening',
                region: 'Cyprus',
                status: 'Pilot initiation',
                statusColor: 'bg-gold/10 text-gold',
                desc: 'Population-level cardiac screening using AI-powered digital stethoscope technology. Ethics submission in preparation.',
              },
            ].map((p) => (
              <Link key={p.href} href={p.href} className="card group hover:border-blue/30 p-7 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`tag text-xs ${p.statusColor}`}>{p.status}</span>
                  <span className="tag-gray text-xs">{p.region}</span>
                </div>
                <h2 className="font-gilroy font-900 text-navy text-2xl mb-1 group-hover:text-blue transition-colors">{p.title}</h2>
                <h3 className="font-gilroy font-600 text-dark/50 text-sm mb-4">{p.subtitle}</h3>
                <p className="text-dark/70 text-sm leading-relaxed flex-1 mb-5">{p.desc}</p>
                <span className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Learn more <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
