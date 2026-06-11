export interface Insight {
  slug: string
  title: string
  excerpt: string
  body: string
  category: string
  tags: string[]
  author: string
  publishedAt: string
}

export const insights: Insight[] = [
  {
    slug: 'market-access-pathways-ukraine-2024',
    title: 'Market Access Pathways for Medical Devices in Ukraine — 2024 Update',
    category: 'Market Access',
    tags: ['Ukraine', 'medical devices', 'regulatory', 'market access'],
    author: 'Medicorex Analytics Team',
    publishedAt: '2024-08-05',
    excerpt: 'A structured overview of current registration requirements, reimbursement pathways, and procurement entry points for medical device manufacturers considering the Ukrainian market.',
    body: `Ukraine's medical device regulatory framework has undergone significant changes since 2022. This note provides a structured overview of current requirements as of mid-2024 for manufacturers and distributors considering market entry.

Registration: Ukraine operates a national medical device registration system managed by the State Expert Centre (SEC) under the Ministry of Health. CE-marked devices with clinical evidence can access a simplified registration pathway. For Class IIa and above, registration typically takes 6–12 months under current conditions.

Public procurement: The majority of medical device procurement is channelled through the Public Health Centre and the Ministry of Health's centralised procurement mechanism, with significant volumes also going through regional health authorities. International organisations (Crown Agents, UNICEF Supply Division) continue to handle a proportion of procurement under donor-funded programmes.

Reimbursement: The reimbursement list (National Drug Formulary equivalent for devices) is still developing. Currently, covered devices are primarily those linked to specific national screening or treatment programmes. Companies seeking reimbursement listing should engage HTA processes early.

Market entry considerations: Companies with prior Eastern European regulatory experience find the Ukrainian process manageable. The primary barriers are documentation requirements (technical files must be submitted in Ukrainian or with certified translation) and the need for a locally registered distributor or representative.`,
  },
  {
    slug: 'hta-frameworks-post-conflict-health-systems',
    title: 'Health Technology Assessment in Post-Conflict Health Systems — Lessons from Ukraine',
    category: 'Policy & HTA',
    tags: ['HTA', 'post-conflict', 'Ukraine', 'health systems', 'policy'],
    author: 'Medicorex Analytics Team',
    publishedAt: '2024-05-18',
    excerpt: 'Applying standard HTA frameworks to a health system undergoing simultaneous conflict disruption and structural reform requires significant methodological adaptation. This article examines key modifications and their implications.',
    body: `Standard health technology assessment (HTA) frameworks were designed for relatively stable health system environments with reliable utilisation data, functioning reference pricing, and predictable budget trajectories. Post-conflict or conflict-affected systems satisfy none of these conditions reliably.

Ukraine presents a particularly interesting case because it was simultaneously implementing a significant primary care and financing reform (2018–2022) while absorbing the impacts of full-scale war from February 2022. The reform introduced capitation-based primary care, expanded the national formulary under the Affordable Medicines Programme, and established the National Health Service of Ukraine (NHSU) as a purchaser. The war disrupted population distribution, facility access, supply chains, and financing flows — but did not halt the institutional reform process.

For HTA practitioners, this creates a compound uncertainty problem. Population denominator data has shifted significantly due to displacement (internal and external). Reference utilisation rates from pre-war periods may not reflect current practice patterns. Budget impact modelling requires assumptions about reconstruction trajectories that are inherently speculative.

The pragmatic adaptations we have found most useful include: using sensitivity ranges rather than point estimates for all population and utilisation parameters; triangulating administrative data against alternative sources (NGO service data, pharmaceutical distributor data, health facility surveys); and explicitly flagging which elements of an assessment are stable versus which depend on conflict trajectory assumptions.

HTA in this context is not a lower-quality exercise — it is a more explicitly uncertain one. Decision-makers need to understand what they are deciding with, and well-structured HTA can still provide meaningful guidance even under conditions of high uncertainty, as long as the uncertainty is made transparent.`,
  },
]
