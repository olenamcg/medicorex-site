import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface Props {
  heading?: string
  subtext?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  dark?: boolean
}

export default function CTABlock({
  heading = "Let's talk about your project",
  subtext = "Send us a brief description of your challenge. We'll respond within 24 hours.",
  primaryLabel = 'Request a Call',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
  dark = true,
}: Props) {
  return (
    <section className={dark ? 'bg-navy' : 'bg-offwhite'}>
      <div className="section-wrapper section-py text-center">
        <h2 className={`text-h2 font-gilroy font-700 mb-4 ${dark ? 'text-white' : 'text-navy'}`}>
          {heading}
        </h2>
        <p className={`text-lead max-w-xl mx-auto mb-8 ${dark ? 'text-white/60' : 'text-dark/70'}`}>
          {subtext}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
            <ArrowRight size={16} />
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className={dark ? 'btn-outline' : 'btn-outline-dark'}>
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
