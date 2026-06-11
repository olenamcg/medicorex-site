import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import BrandBadge from './BrandBadge'
import ConfidentialBadge from './ConfidentialBadge'
import { cn } from '@/lib/utils'
import type { Case } from '@/content/cases'

const statusStyles: Record<string, string> = {
  'Completed':   'bg-green-50 text-green-700 border border-green-200',
  'In Progress': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Under NDA':   'bg-gray-50 text-gray-600 border border-gray-200',
}

export default function CaseCard({ c }: { c: Case }) {
  const isNDA = c.status === 'Under NDA'

  return (
    <article className="card group flex flex-col h-full">
      <div className="p-6 flex flex-col h-full">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <BrandBadge brand={c.brand} />
          <span className={cn('tag text-xs', statusStyles[c.status] || 'tag-gray')}>
            {c.status}
          </span>
          {isNDA && <ConfidentialBadge />}
        </div>

        {/* Title */}
        <h3 className="font-gilroy font-700 text-navy text-base mb-2 group-hover:text-blue transition-colors">
          {isNDA ? `Confidential Engagement — ${c.projectType}` : c.title}
        </h3>

        {/* Meta tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="tag-gray">{c.region}</span>
          <span className="tag-blue">{c.projectType}</span>
          {c.medicalField && <span className="tag-teal">{c.medicalField}</span>}
        </div>

        {/* Teaser */}
        <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-5">
          {isNDA
            ? `Confidential engagement — ${c.projectType}, ${c.region}, ${c.year}. Scope and outcomes available upon request.`
            : c.teaser}
        </p>

        {/* Footer */}
        <div className="mt-auto">
          {isNDA ? (
            <Link href="/contact" className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all">
              Request information <ArrowRight size={14} />
            </Link>
          ) : (
            <Link href={`/cases/${c.slug}`} className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all">
              Read case <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
