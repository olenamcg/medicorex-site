import { defineType, defineField } from 'sanity'

export const insightSchema = defineType({
  name: 'insight',
  title: 'Insight / Publication',
  type: 'document',
  fields: [
    defineField({ name: 'title',       type: 'string',   validation: (R) => R.required() }),
    defineField({ name: 'slug',        type: 'slug',     options: { source: 'title' }, validation: (R) => R.required() }),
    defineField({ name: 'excerpt',     type: 'text',     title: 'Excerpt (for cards)' }),
    defineField({ name: 'body',        type: 'array',    of: [{ type: 'block' }], title: 'Article Body' }),
    defineField({ name: 'coverImage',  type: 'image',    options: { hotspot: true } }),
    defineField({ name: 'category',    type: 'string',   options: { list: ['Market Access', 'Policy & HTA', 'MedTech', 'Ukraine', 'Research'] } }),
    defineField({ name: 'tags',        type: 'array',    of: [{ type: 'string' }] }),
    defineField({ name: 'author',      type: 'string',   title: 'Author (free text)' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
  ],
  preview: { select: { title: 'title', subtitle: 'author' } },
})
