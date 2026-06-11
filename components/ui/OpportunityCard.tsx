'use client'
import { useState } from 'react'
import { ArrowRight, Lock } from 'lucide-react'
import type { Opportunity } from '@/content/opportunities'
import RequestDetailsModal from '@/components/RequestDetailsModal'

const typeStyles: Record<string, string> = {
  Investment:    'tag-blue',
  Partnership:   'tag-teal',
  'Co-development': 'tag-gold',
  'Grant match': 'tag-gray',
}

const stageStyles: Record<string, string> = {
  Concept:    'bg-gray-100 text-gray-600',
  Pilot:      'bg-amber-50 text-amber-700',
  Scaling:    'bg-blue/10 text-blue',
  'Exit-ready':'bg-green-50 text-green-700',
}

export default function OpportunityCard({ opp }: { opp: Opportunity }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <article className="card flex flex-col h-full">
        <div className="p-6 flex flex-col h-full">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`tag ${typeStyles[opp.type] || 'tag-gray'}`}>{opp.type}</span>
            <span className={`tag text-xs ${stageStyles[opp.stage] || 'tag-gray'}`}>{opp.stage}</span>
          </div>

          <h3 className="font-gilroy font-700 text-navy text-base mb-1">{opp.title}</h3>
          <p className="text-xs text-dark/50 font-gilroy font-600 mb-3">{opp.country}</p>

          <p className="text-dark/70 text-sm leading-relaxed flex-1 mb-4">{opp.shortDesc}</p>

          {opp.whatNeeded && (
            <div className="bg-offwhite rounded-lg p-3 mb-5 text-sm text-dark/70">
              <span className="font-gilroy font-700 text-dark block mb-1">What is needed:</span>
              {opp.whatNeeded}
            </div>
          )}

          <button
            onClick={() => setOpen(true)}
            className="mt-auto btn-outline-dark text-sm flex items-center gap-2 justify-center"
          >
            <Lock size={13} />
            Request Details
            <ArrowRight size={13} />
          </button>
        </div>
      </article>

      {open && <RequestDetailsModal opp={opp} onClose={() => setOpen(false)} />}
    </>
  )
}
