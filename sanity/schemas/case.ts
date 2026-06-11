import { defineType, defineField } from 'sanity'

export const caseSchema = defineType({
  name: 'case',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (R) => R.required() }),
    defineField({ name: 'brand', type: 'string', options: { list: ['Medicorex', 'MedCapitalGroup'] } }),
    defineField({ name: 'status', type: 'string', options: { list: ['Completed', 'In Progress', 'Under NDA'] } }),
    defineField({ name: 'region', type: 'string' }),
    defineField({ name: 'projectType', type: 'string', options: { list: ['MedTech', 'Public health system', 'Business consulting', 'Institutional/Donor', 'M&A', 'Research', 'Education', 'Screening pilot'] } }),
    defineField({ name: 'medicalField', type: 'string' }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'teaser', type: 'text' }),
    defineField({ name: 'featured', type: 'boolean', title: 'Featured on homepage' }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'context', type: 'text' }),
    defineField({ name: 'challenge', type: 'text' }),
    defineField({ name: 'approach', type: 'text' }),
    defineField({ name: 'deliverables', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'outcome', type: 'text' }),
    defineField({ name: 'content', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'relatedServices', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
  ],
})
