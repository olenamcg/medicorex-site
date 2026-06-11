import { defineType, defineField } from 'sanity'

export const serviceSchema = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', validation: (R) => R.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'Slug', options: { source: 'title' }, validation: (R) => R.required() }),
    defineField({ name: 'track', type: 'string', title: 'Track', options: { list: ['global', 'ukraine'] } }),
    defineField({ name: 'area', type: 'string', title: 'Area', options: { list: ['medtech-healthtech-ai', 'public-market-access', 'medical-business-consulting', 'institutional-projects'] } }),
    defineField({ name: 'parentService', type: 'reference', to: [{ type: 'service' }], title: 'Parent Service' }),
    defineField({ name: 'tagline', type: 'string', title: 'Tagline' }),
    defineField({ name: 'heroText', type: 'text', title: 'Hero Text' }),
    defineField({ name: 'content', type: 'array', title: 'Content', of: [{ type: 'block' }] }),
    defineField({ name: 'subServices', type: 'array', title: 'Sub-Services', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
    defineField({ name: 'relatedCases', type: 'array', title: 'Related Cases', of: [{ type: 'reference', to: [{ type: 'case' }] }] }),
    defineField({ name: 'ctaText', type: 'string', title: 'CTA Text' }),
  ],
})
