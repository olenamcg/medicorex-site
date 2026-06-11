import { serviceSchema }      from './service'
import { caseSchema }         from './case'
import { consultantSchema }   from './consultant'
import { blogPostSchema }     from './blogPost'
import { insightSchema }      from './insight'
import { opportunitySchema }  from './opportunity'
import { testimonialSchema }  from './testimonial'
import { mediaMentionSchema } from './mediaMention'
import { partnerSchema }      from './partner'

export const schemaTypes = [
  serviceSchema,
  caseSchema,
  consultantSchema,
  blogPostSchema,
  insightSchema,
  opportunitySchema,
  testimonialSchema,
  mediaMentionSchema,
  partnerSchema,
]
