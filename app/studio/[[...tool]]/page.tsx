'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'

// Opt out of static generation — Studio always needs a live render
export const dynamic = 'force-dynamic'

export default function StudioPage() {
  return <NextStudio config={config} />
}
