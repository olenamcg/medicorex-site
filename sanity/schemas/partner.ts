import { defineType, defineField } from 'sanity'

export const partnerSchema = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'type', type: 'string', options: { list: ['Associations & memberships', 'Technology partners', 'Academic partners', 'Ecosystem partners'] } }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'url', type: 'url' }),
  ],
})
