import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemas'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'cbfwqb7u'
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET   || 'production'

export default defineConfig({
  name:    'medicorex',
  title:   'Medicorex CMS',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Services').child(
              S.documentTypeList('service').title('Services')
            ),
            S.listItem().title('Case Studies').child(
              S.documentTypeList('case').title('Case Studies')
            ),
            S.listItem().title("Founder's Blog").child(
              S.documentTypeList('blogPost').title("Blog Posts")
            ),
            S.listItem().title('Insights / Publications').child(
              S.documentTypeList('insight').title('Insights')
            ),
            S.listItem().title('Consultants').child(
              S.documentTypeList('consultant').title('Consultants')
            ),
            S.listItem().title('Opportunities').child(
              S.documentTypeList('opportunity').title('Opportunities')
            ),
            S.listItem().title('Testimonials').child(
              S.documentTypeList('testimonial').title('Testimonials')
            ),
            S.listItem().title('Media Mentions').child(
              S.documentTypeList('mediaMention').title('Media Mentions')
            ),
            S.listItem().title('Partners').child(
              S.documentTypeList('partner').title('Partners')
            ),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
})
