import { getAllCases } from '@/lib/fetch'
import CasesPageClient from './CasesPageClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Selected engagements across MedTech advisory, public health systems, medical business consulting, and institutional development.',
}

export default async function CasesPage() {
  const cases = await getAllCases()
  return <CasesPageClient cases={cases} />
}
