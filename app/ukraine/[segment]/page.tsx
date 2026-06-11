import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import CaseCard from '@/components/ui/CaseCard'
import { cases } from '@/content/cases'
import type { Metadata } from 'next'

const segments: Record<string, {
  title: string
  titleUk: string
  tagline: string
  intro: string
  whoFor: string[]
  services: { title: string; desc: string }[]
  ctaText: string
  relatedTags: string[]
}> = {
  providers: {
    title: 'For Healthcare Providers & Investors',
    titleUk: 'Для постачальників і інвесторів',
    tagline: 'Healthcare business advisory — built for the Ukrainian context',
    intro: 'Ukrainian healthcare providers and investors face decisions that require both business rigour and deep system knowledge. Generic business advisory misses the clinical and regulatory specifics; clinical expertise without financial discipline creates equally bad outcomes. MedCapitalGroup provides both.',
    whoFor: [
      'Private clinic and hospital owners',
      'Healthcare investors and funds',
      'Medical centre management teams',
      'Buyers and sellers of medical assets',
      'New entrants to the Ukrainian medical market',
    ],
    services: [
      { title: 'Business planning & financial modelling', desc: 'Realistic financial projections that reflect how Ukrainian medical businesses actually perform.' },
      { title: 'Investment readiness preparation', desc: 'Preparing your business for investor scrutiny — financials, structure, narrative.' },
      { title: 'Medical & operational due diligence', desc: 'Pre-acquisition assessment covering clinical quality, compliance, and operational risk.' },
      { title: 'Business valuation', desc: 'Independent valuation using methodology appropriate to Ukrainian market conditions.' },
      { title: 'M&A advisory', desc: 'Buy-side and sell-side support for medical asset transactions.' },
    ],
    ctaText: 'Discuss your business situation',
    relatedTags: ['business', 'M&A', 'Ukraine'],
  },
  public: {
    title: 'For Public & Municipal Healthcare',
    titleUk: `Для публічної охорони здоров'я`,
    tagline: 'Evidence-based advisory for public health decision-makers',
    intro: 'Ukrainian public healthcare operates under resource constraints, reform pressures, and now wartime disruption. Decisions must be made faster, with less data, and with higher stakes than in normal operating environments. MedCapitalGroup supports public health authorities with the analytical and advisory capacity to make better decisions.',
    whoFor: [
      'Ministry of Health and central health authorities',
      'Regional health administrations',
      'Municipal healthcare departments',
      'Hospital boards and managing directors',
      'Public health programme managers',
    ],
    services: [
      { title: 'Needs assessment & gap analysis', desc: 'Data-driven baseline assessments for programme design and resource allocation.' },
      { title: 'Health programme design', desc: 'Designing public health programmes that are implementable given actual system constraints.' },
      { title: 'HTA and cost-effectiveness analysis', desc: 'Evidence-based evaluation of health technologies and interventions for public coverage decisions.' },
      { title: 'Market access for public systems', desc: 'Supporting pharmaceutical and device companies entering Ukrainian public procurement.' },
      { title: 'Institutional analytics', desc: 'Epidemiological analysis, utilisation data, and decision-support analytics.' },
    ],
    ctaText: 'Discuss your programme needs',
    relatedTags: ['public-health', 'Ukraine'],
  },
  'for-foreigners': {
    title: 'For International Players in Ukraine',
    titleUk: 'Для міжнародних партнерів в Україні',
    tagline: 'Local knowledge. International standards.',
    intro: 'International organisations, companies, and donors operating in Ukraine\'s healthcare sector require a trusted local partner who can bridge the gap between international frameworks and Ukrainian operational reality. MedCapitalGroup provides that bridge — with direct institutional access, system knowledge, and analytical capability that external parties cannot replicate.',
    whoFor: [
      'International development agencies and donors',
      'Multilateral organisations (UN agencies, World Bank, EBRD)',
      'International NGOs and consortia',
      'Pharmaceutical and medical device companies entering Ukraine',
      'International healthcare investors',
    ],
    services: [
      { title: 'Market entry advisory', desc: 'Regulatory requirements, procurement channels, and stakeholder mapping for Ukraine entry.' },
      { title: 'Institutional programme management', desc: 'End-to-end management of donor-funded health programmes with local institutional access.' },
      { title: 'Needs assessment & baseline studies', desc: 'Data collection and analysis for programme design in Ukrainian context.' },
      { title: 'Stakeholder facilitation', desc: 'Facilitating engagement between international organisations and Ukrainian authorities.' },
      { title: 'Donor reporting & accountability', desc: 'Structured reporting frameworks and results documentation for international funders.' },
    ],
    ctaText: 'Discuss your Ukraine engagement',
    relatedTags: ['institutional', 'Ukraine'],
  },
}

interface Props { params: { segment: string } }

export async function generateStaticParams() {
  return [{ segment: 'providers' }, { segment: 'public' }, { segment: 'for-foreigners' }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = segments[params.segment]
  if (!s) return {}
  return { title: `${s.title} — MedCapitalGroup Ukraine`, description: s.intro.slice(0, 160) }
}

export default function UkraineSegmentPage({ params }: Props) {
  const seg = segments[params.segment]
  if (!seg) notFound()

  const relatedCases = cases.filter((c) =>
    c.brand === 'MedCapitalGroup' || c.tags.some((t) => seg.relatedTags.includes(t)),
  )

  return (
    <>
      <Navbar />

      <section className="bg-navy pt-32 pb-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-1 bg-blue" />
        <div className="section-wrapper relative z-10">
          <Link href="/ukraine" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> Ukraine
          </Link>
          <span className="tag bg-blue/20 text-blue border border-blue/30 mb-4 inline-block">MedCapitalGroup</span>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-1 max-w-2xl">{seg.title}</h1>
          <p className="text-blue/60 font-gilroy font-600 text-sm mb-4">{seg.titleUk}</p>
          <p className="text-teal font-gilroy font-600 text-base italic mb-5">"{seg.tagline}"</p>
          <p className="text-lead text-white/60 max-w-2xl">{seg.intro}</p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="eyebrow mb-3">Who this is for</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-5">Clients we work with</h2>
              <ul className="space-y-2">
                {seg.whoFor.map((w) => (
                  <li key={w} className="flex items-center gap-2.5 text-dark/80 text-sm">
                    <CheckCircle2 size={15} className="text-blue flex-shrink-0" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-3">Services</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-5">What we offer</h2>
              <ul className="space-y-4">
                {seg.services.map((s) => (
                  <li key={s.title}>
                    <p className="font-gilroy font-700 text-navy text-sm mb-0.5">{s.title}</p>
                    <p className="text-dark/60 text-sm">{s.desc}</p>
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
            <div className="eyebrow mb-3">Work</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">Related cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedCases.slice(0, 3).map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock heading={seg.ctaText} dark />
      <Footer />
    </>
  )
}
