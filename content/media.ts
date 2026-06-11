export interface MediaMention {
  slug: string
  title: string
  outlet: string
  type: 'Article' | 'Interview' | 'TV/Radio/Podcast' | 'Conference Talk'
  year: number
  url?: string
  description?: string
}

export const mediaMentions: MediaMention[] = [
  {
    slug: 'medtech-ukraine-health-innovation-2024',
    title: 'MedTech Innovation and the Ukrainian Healthcare Market',
    outlet: 'Healthcare Innovation Forum',
    type: 'Conference Talk',
    year: 2024,
    description: 'Keynote on the intersection of AI diagnostics and healthcare system readiness in post-conflict markets.',
  },
  {
    slug: 'donor-engagement-ukraine-health-interview',
    title: 'How International Donors Can Engage More Effectively with Ukrainian Healthcare',
    outlet: 'Global Health Insights',
    type: 'Interview',
    year: 2023,
    description: 'In-depth interview on the structural challenges of international donor programmes in Ukraine and what works.',
  },
  {
    slug: 'hta-eastern-europe-conference',
    title: 'HTA Frameworks in Eastern Europe: Challenges and Adaptations',
    outlet: 'HTAi Annual Meeting',
    type: 'Conference Talk',
    year: 2024,
    description: 'Presentation on methodological adaptations required for HTA in post-conflict and transitional health systems.',
  },
]
