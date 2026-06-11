import { defineType, defineField } from 'sanity'

export const opportunitySchema = defineType({
  name: 'opportunity',
  title: 'Opportunity',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'type', type: 'string', options: { list: ['Investment', 'Partnership', 'Co-development', 'Grant match'] } }),
    defineField({ name: 'stage', type: 'string', options: { list: ['Concept', 'Pilot', 'Scaling', 'Exit-ready'] } }),
    defineField({ name: 'country', type: 'string' }),
    defineField({ name: 'medicalField', type: 'string' }),
    defineField({ name: 'shortDesc', type: 'text', title: 'Short Description (public)' }),
    defineField({ name: 'whatNeeded', type: 'text', title: 'What is needed (public, no ticket size)' }),
    defineField({ name: 'requestLeads', type: 'array', title: 'Leads (from form)', of: [
      {
        type: 'object',
        fields: [
          { name: 'name', type: 'string' },
          { name: 'organisation', type: 'string' },
          { name: 'role', type: 'string' },
          { name: 'email', type: 'string' },
          { name: 'message', type: 'text' },
          { name: 'receivedAt', type: 'datetime' },
        ],
      },
    ]}),
  ],
})
