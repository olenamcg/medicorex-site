import Link from 'next/link'
import { ArrowRight, Cpu, BarChart3, Building2, Globe2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import CaseCard from '@/components/ui/CaseCard'
import TestimonialCard from '@/components/ui/TestimonialCard'
import { formatDate } from '@/lib/utils'
import ServiceCard from '@/components/ui/ServiceCard'
import HeroSlider from '@/components/HeroSlider'
import {
  getFeaturedCases,
  getFeaturedTestimonials,
  getLatestBlogPosts,
  getAllOpportunities,
} from '@/lib/fetch'

const services = [
  { href: '/services/medtech-healthtech-ai',       icon: Cpu,       title: 'MedTech / HealthTech / AI',      description: 'Clinical validation, regulatory pathways, market entry, and investor materials for health technology companies.',   tag: 'Technology' },
  { href: '/services/public-health-systems',       icon: BarChart3, title: 'Public & Market Access',         description: 'Needs assessment, HTA, programme design, and market access strategy for public health systems.',                  tag: 'Public health' },
  { href: '/services/medical-business-consulting', icon: Building2, title: 'Medical Business Consulting',    description: 'Financial modelling, due diligence, valuation, and M&A advisory for medical businesses and assets.',              tag: 'Business' },
  { href: '/services/donor-partnerships',          icon: Globe2,    title: 'Institutional Projects',         description: 'End-to-end management of complex, multi-stakeholder health programmes for international donors and agencies.',    tag: 'Institutional' },
]

export default async function HomePage() {
  const [featuredCases, featuredTestimonials, latestPosts, opportunities] = await Promise.all([
    getFeaturedCases(),
    getFeaturedTestimonials(),
    getLatestBlogPosts(2),
    getAllOpportunities(),
  ])

  return (
    <>
      <Navbar />

      {/* HERO SLIDER */}
      <HeroSlider />

      {/* SERVICES */}
      <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-24">
        <div className="section-wrapper">
          <div className="mb-12">
            <span className="section-rule" />
            <div className="eyebrow mb-3">What we do</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy max-w-xl">Four practice areas.<br />One integrated advisory approach.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => <ServiceCard key={s.href} {...s} />)}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-outline-dark">View all services <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* FEATURED CASES */}
      {featuredCases.length > 0 && (
        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="section-rule" />
                <div className="eyebrow mb-3">Case studies</div>
                <h2 className="text-h2 font-gilroy font-700 text-navy">Selected work</h2>
              </div>
              <Link href="/cases" className="hidden md:flex items-center gap-1 text-blue font-gilroy font-600 text-sm hover:gap-2 transition-all">All cases <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredCases.map((c) => <CaseCard key={c.slug} c={c} />)}
            </div>
          </div>
        </section>
      )}

      {/* FOUNDER BLOG TEASER */}
      {latestPosts.length > 0 && (
        <section className="bg-white pt-8 md:pt-12 pb-16 md:pb-24">
          <div className="section-wrapper">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="section-rule" />
                <div className="eyebrow mb-3">{"Founder's perspective"}</div>
                <h2 className="text-h2 font-gilroy font-700 text-navy">From the desk<br />of Olena Chernenko</h2>
              </div>
              <Link href="/blog" className="hidden md:flex items-center gap-1 text-blue font-gilroy font-600 text-sm hover:gap-2 transition-all">All posts <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {latestPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="card group p-6 flex flex-col hover:border-blue/20">
                  <div className="flex gap-2 mb-4">
                    <span className="tag bg-blue/10 text-blue border border-blue/15">{post.category}</span>
                    {post.tags.slice(0, 1).map((t) => (
                      <span key={t} className="tag bg-gray-100 text-dark/60 border border-gray-200">{t}</span>
                    ))}
                  </div>
                  <h3 className="font-gilroy font-700 text-navy text-base mb-3 group-hover:text-blue transition-colors leading-snug flex-1">
                    {post.title}
                  </h3>
                  <p className="text-dark/60 text-sm leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-xs text-dark/40 font-gilroy font-600">{formatDate(post.publishedAt)}</span>
                    <span className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OPPORTUNITIES TEASER */}
      {opportunities.length > 0 && (
        <section className="bg-navy section-py">
          <div className="section-wrapper">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="eyebrow-light mb-3">Active initiatives</div>
                <h2 className="text-h2 font-gilroy font-700 text-white">Investment &amp; Partnership<br />Opportunities</h2>
              </div>
              <Link href="/opportunities" className="hidden md:flex items-center gap-1 text-teal font-gilroy font-600 text-sm hover:gap-2 transition-all">View all <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {opportunities.slice(0, 2).map((opp) => (
                <div key={opp.slug} className="card-dark p-6">
                  <div className="flex gap-2 mb-3">
                    <span className="tag bg-teal/20 text-teal">{opp.type}</span>
                    <span className="tag bg-white/10 text-white/60">{opp.stage}</span>
                  </div>
                  <h3 className="font-gilroy font-700 text-white text-base mb-1">{opp.title}</h3>
                  <p className="text-white/40 text-xs mb-3">{opp.country}</p>
                  <p className="text-white/60 text-sm leading-relaxed mb-5">{opp.shortDesc}</p>
                  <Link href="/opportunities" className="text-teal text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all">Learn more <ArrowRight size={13} /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {featuredTestimonials.length > 0 && (
        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <span className="section-rule" />
            <div className="eyebrow mb-3">Testimonials</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-10 max-w-lg">What clients say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredTestimonials.map((t) => <TestimonialCard key={t.slug} t={t} />)}
            </div>
          </div>
        </section>
      )}

      <CTABlock
        heading="Every project starts with a conversation."
        subtext="Tell us about your challenge. We'll tell you whether and how we can help — within 24 hours."
        primaryLabel="Request a Call"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
      <Footer />
    </>
  )
}
