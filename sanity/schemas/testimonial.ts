import { defineType, defineField } from 'sanity'

export const testimonialSchema = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', type: 'text', validation: (R) => R.required() }),
    defineField({ name: 'authorName', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'authorRole', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'company', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'sourceType', type: 'string', options: { list: ['LinkedIn Recommendation', 'Verified Client', 'Conference feedback'] } }),
    defineField({ name: 'language', type: 'string', options: { list: ['en', 'uk'] } }),
    defineField({ name: 'featured', type: 'boolean' }),
    defineField({ name: 'status', type: 'string', options: { list: ['draft', 'published'] }, initialValue: 'draft' }),
    defineField({ name: 'date', type: 'date' }),
  ],
})
