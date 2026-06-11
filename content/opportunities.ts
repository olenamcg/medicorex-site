export interface Opportunity {
  slug: string
  title: string
  type: 'Investment' | 'Partnership' | 'Co-development' | 'Grant match'
  stage: 'Concept' | 'Pilot' | 'Scaling' | 'Exit-ready'
  country: string
  medicalField: string
  shortDesc: string
  whatNeeded: string
}

export const opportunities: Opportunity[] = [
  {
    slug: 'checkeye-mena-partnership',
    title: 'AI Retinal Screening Programme — CheckEye Pilot, MENA Region',
    type: 'Partnership',
    stage: 'Pilot',
    country: 'MENA Region',
    medicalField: 'Ophthalmology',
    shortDesc: 'Active pilot of AI-powered diabetic retinopathy detection in partnership with an academic institution. Seeking strategic clinical and institutional partners to support scale-up across additional sites.',
    whatNeeded: 'Clinical co-investigator / academic institutional partner for additional screening sites. Introductions to national ophthalmology associations and diabetes care networks.',
  },
  {
    slug: 'stethophone-cyprus-clinical-coinvestigator',
    title: 'Valvular Heart Disease Screening Pilot — Stethophone, Cyprus',
    type: 'Co-development',
    stage: 'Pilot',
    country: 'Cyprus',
    medicalField: 'Cardiology',
    shortDesc: 'Initiating a population-level screening pilot for valvular heart disease using AI-powered digital stethoscope technology at primary care level. Ethics submission in preparation.',
    whatNeeded: 'Clinical co-investigator with cardiology / primary care background in Cyprus or interest in cross-border pilot design. Academic institution partner for ethics sponsorship welcome.',
  },
]
