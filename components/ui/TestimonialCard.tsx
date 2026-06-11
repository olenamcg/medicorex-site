import { Quote } from 'lucide-react'
import type { Testimonial } from '@/content/testimonials'

const sourceBadge: Record<string, string> = {
  'LinkedIn Recommendation': 'bg-blue/10 text-blue',
  'Facebook':                'bg-sky-100 text-sky-700',
  'Conference feedback':     'bg-gold/10 text-gold',
  'Verified Client':         'bg-teal/10 text-teal',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4 shadow-sm">
      <Quote size={24} className="text-blue/30" />
      <blockquote className="text-dark/80 leading-relaxed text-sm italic flex-1">
        "{t.quote}"
      </blockquote>
      <div className="flex items-start justify-between gap-3 mt-2">
        <div>
          <p className="font-gilroy font-700 text-navy text-sm">{t.authorName}</p>
          <p className="text-dark/50 text-xs">{t.authorRole}</p>
          {t.companyUrl ? (
            <a
              href={t.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue text-xs hover:underline"
            >
              {t.company}
            </a>
          ) : (
            <p className="text-dark/40 text-xs">{t.company}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          {t.sourceType && t.sourceType !== 'Verified Client' && (
            <span className={`tag text-xs ${sourceBadge[t.sourceType] || 'tag-gray'}`}>
              {t.sourceType}
            </span>
          )}
          <span className="text-dark/30 text-xs">{formatDate(t.date)}</span>
        </div>
      </div>
    </article>
  )
}
