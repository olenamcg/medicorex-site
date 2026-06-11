import Link from 'next/link'
import { ArrowRight, Building2, Globe2, Users } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ukraine — MedCapitalGroup',
  description: 'MedCapitalGroup — healthcare advisory specifically for the Ukrainian market.',
}

const tracks = [
  {
    href: '/ukraine/providers',
    icon: Building2,
    title: 'For Providers & Investors',
    subtitle: 'Для постачальників і інвесторів',
    description: 'Medical business consulting, investment readiness, M&A advisory, and operational support for Ukrainian healthcare providers and investors.',
    tags: ['Business planning', 'Due diligence', 'Valuation', 'M&A'],
  },
  {
    href: '/ukraine/public',
    icon: Users,
    title: 'For Public & Municipal Healthcare',
    subtitle: `Для публічної охорони здоров’я`,
    description: 'Programme design, needs assessment, and analytical support for Ukrainian public health authorities, municipalities, and reform initiatives.',
    tags: ['Programme design', 'Needs assessment', 'HTA', 'Reform advisory'],
  },
  {
    href: '/ukraine/for-foreigners',
    icon: Globe2,
    title: 'For International Players',
    subtitle: 'Для міжнародних партнерів',
    description: 'Market entry, institutional engagement, donor programme advisory, and local expertise for international organisations and companies operating in Ukraine.',
    tags: ['Market entry', 'Institutional projects', 'Donor advisory', 'Regulatory'],
  },
]

export default function UkrainePage() {
  return (
    <>
      <Navbar />

      <section className="bg-navy pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }} />
        <div className="absolute left-0 top-0 h-full w-0.5 bg-blue" />
        <div className="section-wrapper relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="tag bg-blue/20 text-blue border border-blue/30">MedCapitalGroup</span>
            <span className="tag bg-white/10 text-white/50">Ukraine</span>
            <span className="text-xl">🇺🇦</span>
          </div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-3 max-w-2xl">
            МедКапіталГруп
          </h1>
          <h2 className="text-h2 font-gilroy font-600 text-white/70 mb-5 max-w-2xl">
            Healthcare Advisory for Ukraine
          </h2>
          <p className="text-lead text-white/60 max-w-2xl mb-4">
            Ukraine&apos;s healthcare system is complex, rapidly evolving, and operating under extraordinary pressure.
            Effective advisory here requires system knowledge, institutional relationships, and operational experience
            that cannot be substituted by generic frameworks.
          </p>
          <p className="text-white/40 text-sm italic">
            MedCapitalGroup is the Ukraine-focused practice of Medicorex, operating under its own brand within the Ukrainian market.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <span className="section-rule" />
          <div className="eyebrow mb-3">Who we serve</div>
          <h2 className="text-h2 font-gilroy font-700 text-navy mb-10 max-w-xl">
            Three distinct entry points for Ukraine
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tracks.map((t) => {
              const Icon = t.icon
              return (
                <Link key={t.href} href={t.href} className="card group hover:border-blue/30 p-7 flex flex-col h-full">
                  <div className="w-11 h-11 bg-blue/10 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-blue" />
                  </div>
                  <h3 className="font-gilroy font-700 text-navy text-base mb-0.5 group-hover:text-blue transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-blue/50 text-xs font-gilroy font-600 mb-3">{t.subtitle}</p>
                  <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-4">{t.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {t.tags.map((tag) => <span key={tag} className="tag-gray text-xs">{tag}</span>)}
                  </div>
                  <span className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    Learn more <ArrowRight size={13} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy section-py">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-3">Why this matters</div>
          <h2 className="text-h2 font-gilroy font-700 text-white max-w-xl mb-10">
            Ukraine is not a standard market advisory context
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
            {[
              { title: 'System complexity', text: 'Ukraine has a functioning health system that has undergone significant structural reform since 2018. It requires specialist knowledge, not generic developing-market frameworks.' },
              { title: 'Data landscape', text: 'Substantial administrative data exists but is fragmented. Effective analytics requires knowing where to look and how to interpret what you find.' },
              { title: 'Institutional context', text: 'The Ministry of Health, NHSU, and regional authorities have real authority. Programmes that bypass them consistently fail to achieve sustainable outcomes.' },
              { title: 'Wartime realities', text: 'The full-scale war has created new access constraints, displacement effects, and resource pressures — but has not halted system-level activity.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-0.5 bg-blue flex-shrink-0 mt-1 self-stretch" />
                <div>
                  <h3 className="font-gilroy font-700 text-white text-base mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock
        heading="Working in Ukraine? Let us talk."
        subtext="Whether you are a local provider, investor, or international organisation, we can help you navigate the system."
        primaryLabel="Request a Call"
        primaryHref="/contact"
        dark
      />
      <Footer />
    </>
  )
}
