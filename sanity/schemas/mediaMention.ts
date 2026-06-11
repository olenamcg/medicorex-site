import { defineType, defineField } from 'sanity'

export const mediaMentionSchema = defineType({
  name: 'mediaMention',
  title: 'Media Mention',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'outlet', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'type', type: 'string', options: { list: ['Article', 'Interview', 'TV/Radio/Podcast', 'Conference Talk'] } }),
    defineField({ name: 'year', type: 'number' }),
    defineField({ name: 'url', type: 'url' }),
    defineField({ name: 'previewImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'description', type: 'text' }),
  ],
})
