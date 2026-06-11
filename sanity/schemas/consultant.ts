import { defineType, defineField } from 'sanity'

export const consultantSchema = defineType({
  name: 'consultant',
  title: 'Consultant',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, validation: (R) => R.required() }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'isFounder', type: 'boolean', title: 'Is Founder' }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bio', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'expertise', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'linkedin', type: 'url', title: 'LinkedIn URL' }),
    defineField({ name: 'selectedCases', type: 'array', of: [{ type: 'reference', to: [{ type: 'case' }] }] }),
  ],
})
