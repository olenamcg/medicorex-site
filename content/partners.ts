export interface Partner {
  name: string
  type: 'Associations & memberships' | 'Technology partners' | 'Academic partners' | 'Ecosystem partners'
  description: string
  url?: string
}

export const partners: Partner[] = [
  {
    name: 'WHO — World Health Organization',
    type: 'Ecosystem partners',
    description: 'Engaged on public health assessments and system-level programmes in Ukraine and globally.',
  },
  {
    name: 'USAID',
    type: 'Ecosystem partners',
    description: 'Collaborating on healthcare development initiatives in Ukraine.',
  },
  {
    name: 'UNICEF',
    type: 'Ecosystem partners',
    description: 'Supporting health programme design and supply chain initiatives.',
  },
  {
    name: 'SIDA — Swedish International Development Agency',
    type: 'Ecosystem partners',
    description: 'Partner on health system strengthening programmes in Eastern Europe.',
  },
  {
    name: 'HTAi — Health Technology Assessment International',
    type: 'Associations & memberships',
    description: 'Member organisation for HTA professionals and researchers globally.',
    url: 'https://htai.org',
  },
  {
    name: 'CheckEye',
    type: 'Technology partners',
    description: 'AI retinal screening technology — active pilot partnership in MENA.',
  },
  {
    name: 'Stethophone',
    type: 'Technology partners',
    description: 'AI cardiac auscultation technology — active pilot partnership in Cyprus.',
  },
]
