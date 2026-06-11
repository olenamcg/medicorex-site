'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CaseCard from '@/components/ui/CaseCard'
import FilterBar, { FilterGroup } from '@/components/ui/FilterBar'
import type { Case } from '@/content/cases'

const filterGroups: FilterGroup[] = [
  {
    key: 'brand',
    label: 'Brand',
    multiSelect: true,
    options: [
      { value: 'Medicorex',       label: 'MedicorexGroup' },
      { value: 'MedCapitalGroup', label: 'MedCapitalGroup' },
    ],
  },
  {
    key: 'region',
    label: 'Region',
    multiSelect: true,
    options: ['EU', 'North America', 'Ukraine', 'Central Asia', 'Worldwide'],
  },
  {
    key: 'projectType',
    label: 'Project type',
    options: [
      'MedTech / HealthTech / AI',
      'Medical Business Consulting',
      'Public Health Systems',
      'Research & Evidence',
      'Education & Training',
      'Donor Partnerships',
    ],
  },
  {
    key: 'status',
    label: 'Status',
    options: ['Completed', 'In Progress', 'Under NDA'],
  },
]

export default function CasesPageClient({ cases }: { cases: Case[] }) {
  const [filters, setFilters] = useState<Record<string, string[]>>({})

  const filtered = cases.filter((c) => {
    for (const [key, vals] of Object.entries(filters)) {
      if (!vals.length) continue
      if (key === 'brand'       && !vals.includes(c.brand))       return false
      if (key === 'region'      && !vals.includes(c.region))      return false
      if (key === 'projectType' && !vals.includes(c.projectType)) return false
      if (key === 'status'      && !vals.includes(c.status))      return false
    }
    return true
  })

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-16">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Case studies</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4 max-w-2xl">
            Selected engagements
          </h1>
          <p className="text-lead text-white/60 max-w-xl">
            Projects across MedTech advisory, public health systems, medical business consulting, and institutional development.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="sticky top-20 z-20 bg-white pt-2 pb-4 mb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 border-b border-gray-100">
            <FilterBar groups={filterGroups} onChange={setFilters} />
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-dark/40">
              <p className="font-gilroy font-600">No cases match the selected filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          )}

          <p className="mt-10 text-dark/40 text-xs max-w-xl">
            NDA-protected cases are listed with anonymised descriptions. Full scope and outcomes are available to qualified enquirers upon request and verification.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
