import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ChevronDown, CheckCircle2, ChevronLeft, Construction } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABlock from '@/components/ui/CTABlock'
import CaseCard from '@/components/ui/CaseCard'
import PhotoWithTooltip from '@/components/ui/PhotoWithTooltip'
import { serviceAreas } from '@/content/services'
import { cases } from '@/content/cases'
import type { Metadata } from 'next'

interface Props {
  params: { area: string }
}

export async function generateStaticParams() {
  return [
    { area: 'medtech-healthtech-ai' },
    { area: 'medical-business-consulting' },
    { area: 'public-health-systems' },
    { area: 'donor-partnerships' },
    { area: 'research-evidence' },
    { area: 'education-training' },
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceAreas.find((s) => s.area === params.area)
  if (!s) return {}
  return { title: s.title.replace(/\n/g, ' '), description: s.heroText.slice(0, 160) }
}

function ServiceTitle({ title }: { title: string }) {
  const parts = title.split('\n')
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {part}
        </span>
      ))}
    </>
  )
}

export default function ServiceAreaPage({ params }: Props) {
  const service = serviceAreas.find((s) => s.area === params.area)
  if (!service) notFound()

  const relatedCases = cases.filter((c) =>
    c.tags.some((t) => service.relatedCaseTags.includes(t)),
  )

  const heroPhoto = service.photos[0] ?? null

  // ── In-development placeholder ──────────────────────────────────────────────
  if (service.inDevelopment) {
    return (
      <>
        <Navbar />
        <section className="hero-dark pt-32 pb-24 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal" />
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '48px 48px',
          }} />
          <div className="section-wrapper relative z-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors"
            >
              <ChevronLeft size={14} /> All services
            </Link>
            <div className="eyebrow-light mb-4">Service area</div>
            <h1 className="text-h1 font-gilroy font-700 text-white max-w-3xl mb-5">
              <ServiceTitle title={service.title} />
            </h1>
            <p className="text-lg text-teal font-gilroy font-600 mb-6 italic">
              &ldquo;{service.tagline}&rdquo;
            </p>
          </div>
        </section>

        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <div className="flex flex-col items-center text-center max-w-lg mx-auto gap-6 py-16">
              <div className="w-16 h-16 bg-navy/10 flex items-center justify-center">
                <Construction size={28} className="text-navy/40" />
              </div>
              <div>
                <h2 className="text-h3 font-gilroy font-700 text-navy mb-3">Page in development</h2>
                <p className="text-dark/60 leading-relaxed">
                  We are currently preparing the full content for this service area.
                  In the meantime, please contact us directly — we are happy to discuss your needs.
                </p>
              </div>
              <Link href="/contact" className="btn-primary">
                {service.ctaText} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </>
    )
  }

  // ── Full service page ───────────────────────────────────────────────────────
  return (
    <>
      <Navbar />

      {/* Hero — 2-column: text left, photo right */}
      <section className="hero-dark pt-32 pb-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal" />
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }} />
        <div className="section-wrapper relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-gilroy font-600 mb-8 transition-colors"
              >
                <ChevronLeft size={14} /> All services
              </Link>
              <div className="eyebrow-light mb-4">Service area</div>
              <h1 className="text-h1 font-gilroy font-700 text-white max-w-3xl mb-5">
                <ServiceTitle title={service.title} />
              </h1>
              <p className="text-lg text-teal font-gilroy font-600 mb-6 italic">
                &ldquo;{service.tagline}&rdquo;
              </p>
              <p className="text-lead text-white/60 max-w-xl mb-10">
                {service.heroText}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  {service.ctaText} <ArrowRight size={16} />
                </Link>
                <a href="#sub-services" className="btn-outline">
                  See sub-services
                </a>
              </div>
            </div>
            {/* Right: photo */}
            {heroPhoto && (
              <div className="hidden md:block relative h-96">
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt ?? heroPhoto.tooltip}
                    fill
                    className="object-cover opacity-70"
                    sizes="(max-width: 1200px) 50vw, 600px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy via-transparent to-transparent" />

                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="bg-offwhite section-py-sm">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="eyebrow mb-3">Who this is for</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-4">Clients we work with</h2>
              <ul className="space-y-2">
                {service.whoFor.map((w) => (
                  <li key={w} className="flex items-center gap-2.5 text-dark/80">
                    <CheckCircle2 size={16} className="text-teal flex-shrink-0" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-3">Typical situations</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-4">When clients come to us</h2>
              <ul className="space-y-2">
                {service.situations.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-dark/80 text-sm leading-relaxed">
                    <div className="w-1.5 h-1.5 bg-blue mt-2 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Photo gallery — moved below "Who this is for" */}
      {service.photos.length > 0 && (
        <section className="bg-white section-py-sm">
          <div className="section-wrapper">
            <div className={`grid gap-4 ${
              service.photos.length === 1
                ? 'grid-cols-1'
                : service.photos.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-3'
            }`}>
              {service.photos.map((photo, i) => (
                <div key={i} className="relative h-64 md:h-72">
                  <PhotoWithTooltip photo={photo} className="absolute inset-0 w-full h-full" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What we do + What you get */}
      <section className="bg-offwhite section-py">
        <div className="section-wrapper">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="eyebrow mb-3">Approach</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-6">What we do</h2>
              <ul className="space-y-3">
                {service.whatWeDo.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-dark/80">
                    <div className="w-5 h-5 bg-navy/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 bg-navy" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-3">Outcomes</div>
              <h2 className="text-h3 font-gilroy font-700 text-navy mb-6">What you get</h2>
              <ul className="space-y-3">
                {service.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-dark/80">{item}</span>
                  </li>
                ))}
              </ul>

              {/* When it makes sense */}
              <div className="mt-8 p-5 bg-white border-l-2 border-teal">
                <p className="text-xs font-gilroy font-700 uppercase tracking-wider text-dark/40 mb-3">When it makes sense</p>
                <ul className="space-y-1.5">
                  {service.whenMakesSense.map((w) => (
                    <li key={w} className="text-sm text-dark/70 flex items-center gap-2">
                      <ChevronDown size={12} className="-rotate-90 text-blue" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-services */}
      {service.subServices.length > 0 && (
        <section id="sub-services" className="bg-white section-py">
          <div className="section-wrapper">
            <div className="eyebrow mb-3">Sub-services</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-10">Specific services within this area</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.subServices.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/services/${service.area}/${sub.slug}`}
                  className="card group hover:border-blue/30 p-6 flex flex-col h-full"
                >
                  <h3 className="font-gilroy font-700 text-navy text-base mb-2 group-hover:text-blue transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-4">{sub.description}</p>
                  <span className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Details <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related cases */}
      {relatedCases.length > 0 && (
        <section className="bg-offwhite section-py">
          <div className="section-wrapper">
            <div className="eyebrow mb-3">Related work</div>
            <h2 className="text-h2 font-gilroy font-700 text-navy mb-8">Case studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedCases.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock heading={service.ctaText} />
      <Footer />
    </>
  )
}
