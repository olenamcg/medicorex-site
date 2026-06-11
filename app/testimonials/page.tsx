import { getPublishedTestimonials } from '@/lib/fetch'
import TestimonialsPageClient from './TestimonialsPageClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Client Testimonials',
  description: 'Verified testimonials from clients and partners of Medicorex and MedCapitalGroup.',
}

export default async function TestimonialsPage() {
  const testimonials = await getPublishedTestimonials()
  return <TestimonialsPageClient testimonials={testimonials} />
}
