import Link from 'next/link'
import { Cpu, BarChart3, Building2, Globe2, FlaskConical, GraduationCap, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services — Healthcare Advisory',
  description: 'Six practice areas covering MedTech advisory, public health systems, medical business consulting, institutional development projects, research & evidence, and education & training.',
}

const serviceAreas = [
  {
    href: '/services/medtech-healthtech-ai',
    icon: Cpu,
    color: 'teal',
    number: '01',
    title: 'MedTech / HealthTech / AI Consulting',
    tagline: 'From product to market — built on clinical reality',
    description: 'Strong technology creates real value in healthcare only when it is aligned with how healthcare systems actually operate. We help health technology companies bridge the gap between product capability and clinical adoption.',
    for: ['MedTech founders', 'AI developers', 'Scaling startups', 'Investors'],
    subServices: ['Clinical Validation', 'Regulatory Advisory', 'Market Entry', 'Pilot Design', 'Investor Materials'],
    inDevelopment: false,
  },
  {
    href: '/services/medical-business-consulting',
    icon: Building2,
    color: 'gold',
    number: '02',
    title: 'Medical Business Consulting',
    tagline: 'Sound financial logic for medical assets',
    description: 'Behind many struggling or unstable medical projects lies the same issue: decisions made without clear understanding of financial logic, operational capacity, and market reality.',
    for: ['Clinic & hospital owners', 'Healthcare investors', 'Management teams', 'Asset buyers & sellers'],
    subServices: ['Business Planning', 'Due Diligence', 'Valuation', 'M&A Support', 'Operational Audit'],
    inDevelopment: false,
  },
  {
    href: '/services/public-health-systems',
    icon: BarChart3,
    color: 'blue',
    number: '03',
    title: 'Public Health Consulting',
    tagline: 'Where public interest meets market dynamics',
    description: 'Large-scale healthcare decisions sit at the intersection of public interest and market dynamics. We provide the analytical rigour and institutional credibility to navigate this space.',
    for: ['Ministries & authorities', 'Multilateral organisations', 'Pharma companies', 'Medical device manufacturers'],
    subServices: ['Needs Assessment', 'HTA & Cost-Effectiveness', 'Programme Design', 'Market Access Strategy', 'PPP & Reimbursement'],
    inDevelopment: false,
  },
  {
    href: '/services/donor-partnerships',
    icon: Globe2,
    color: 'teal',
    number: '04',
    title: 'Institutional & Development Healthcare Projects in Ukraine',
    tagline: 'Structured, managed entry into a complex system',
    description: 'Ukraine is not a blank field for healthcare interventions. It is a complex system shaped by institutional constraints, data gaps, and post-war realities. Effective engagement requires deep system knowledge.',
    for: ['International donors', 'Development agencies', 'Multilateral organisations', 'International NGOs'],
    subServices: ['Needs Assessment', 'Project Management', 'Donor Reporting', 'System Evaluation'],
    inDevelopment: false,
  },
  {
    href: '/services/research-evidence',
    icon: FlaskConical,
    color: 'blue',
    number: '05',
    title: 'Research & Evidence',
    tagline: 'Rigorous evidence for complex decisions',
    description: 'Systematic generation and synthesis of evidence to support healthcare decisions — from epidemiological research to health services analysis and programme evaluation.',
    for: ['Public health authorities', 'International organisations', 'Academic partners', 'Policymakers'],
    subServices: ['Evidence Synthesis', 'Epidemiological Analysis', 'Programme Evaluation', 'Health Services Research'],
    inDevelopment: true,
  },
  {
    href: '/services/education-training',
    icon: GraduationCap,
    color: 'gold',
    number: '06',
    title: 'Education & Training',
    tagline: 'Building capability across healthcare organisations',
    description: 'Structured education and professional development programmes for healthcare leaders, managers, and teams — grounded in real-world practice and system knowledge.',
    for: ['Healthcare leaders', 'Medical managers', 'University partners', 'Hospital teams'],
    subServices: ['Leadership Programmes', 'Management Training', 'Seminars & Workshops', 'Academic Collaboration'],
    inDevelopment: true,
  },
]

const accentBar: Record<string, string> = {
  teal: 'bg-teal',
  blue: 'bg-blue',
  gold: 'bg-gold',
}
const iconBg: Record<string, string> = {
  teal: 'bg-teal/10',
  blue: 'bg-blue/10',
  gold: 'bg-gold/10',
}
const iconColor: Record<string, string> = {
  teal: 'text-teal',
  blue: 'text-blue',
  gold: 'text-gold',
}
const tagColor: Record<string, string> = {
  teal: 'bg-teal/10 text-teal border-teal/20',
  blue: 'bg-blue/10 text-blue border-blue/20',
  gold: 'bg-gold/10 text-gold border-gold/20',
}

export default function ServicesHubPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero-dark pt-32 pb-20 relative overflow-hidden">
        {/* Geometric accent */}
        <div className="absolute right-0 top-0 w-64 h-full opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(90deg, white 0, white 1px, transparent 1px, transparent 48px), repeating-linear-gradient(0deg, white 0, white 1px, transparent 1px, transparent 48px)' }} />
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal" />
        <div className="section-wrapper relative z-10">
          <div className="eyebrow-light mb-4">Services</div>
          <h1 className="text-h1 font-gilroy font-700 text-white max-w-2xl mb-5">
            Advisory across the full<br />healthcare value chain
          </h1>
          <p className="text-lead text-white/60 max-w-2xl">
            From MedTech market entry to national health programme design — six integrated practice areas built around how healthcare decisions are actually made.
          </p>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-offwhite section-py">
        <div className="section-wrapper space-y-6">
          {serviceAreas.map((s) => {
            const Icon = s.icon
            return (
              <article
                key={s.href}
                className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
              >
                {/* Top accent bar */}
                <div className={`h-0.5 w-full ${accentBar[s.color]}`} />

                <div className="p-8 md:p-10">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-5">
                        <div className={`w-10 h-10 flex items-center justify-center ${iconBg[s.color]}`}>
                          <Icon size={20} className={iconColor[s.color]} />
                        </div>
                        <span className={`tag border ${tagColor[s.color]}`}>{s.tagline}</span>
                        {s.inDevelopment && (
                          <span className="tag border bg-navy/5 text-navy/40 border-navy/10 text-xs">In development</span>
                        )}
                      </div>

                      <div className="flex items-start gap-4 mb-3">
                        <span className="font-gilroy font-900 text-dark/10 text-4xl leading-none mt-0.5 select-none">{s.number}</span>
                        <h2 className="text-h3 font-gilroy font-700 text-navy">
                          {s.title}
                        </h2>
                      </div>

                      <p className="text-dark/70 leading-relaxed mb-6 max-w-prose">{s.description}</p>

                      {/* Who for */}
                      <div className="mb-4">
                        <span className="text-xs font-gilroy font-700 uppercase tracking-wider text-dark/40 block mb-2">For</span>
                        <div className="flex flex-wrap gap-1.5">
                          {s.for.map((f) => (
                            <span key={f} className="tag bg-gray-100 text-dark/70">{f}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="md:w-60 flex flex-col justify-between border-l border-gray-100 md:pl-8">
                      <div>
                        <span className="text-xs font-gilroy font-700 uppercase tracking-wider text-dark/40 block mb-3">Sub-services</span>
                        <ul className="space-y-2">
                          {s.subServices.map((ss) => (
                            <li key={ss} className="flex items-center gap-2 text-sm text-dark/70">
                              <div className={`w-1 h-1 flex-shrink-0 ${accentBar[s.color]}`} />
                              {ss}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={s.href}
                        className="mt-8 btn-outline-dark flex items-center gap-2 justify-center text-sm"
                      >
                        {s.inDevelopment ? 'View page' : 'Full service overview'} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <CTABlock
        heading="Not sure which service fits your need?"
        subtext="Describe your challenge in a message and we'll suggest the right starting point."
        primaryLabel="Get in touch"
        primaryHref="/contact"
        dark
      />
      <Footer />
    </>
  )
}
