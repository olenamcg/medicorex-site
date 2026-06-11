export interface ServicePhoto {
  src: string
  tooltip: string
  alt?: string
}

export interface SubService {
  slug: string
  title: string
  description: string
  whoNeedsThis: string[]
  delivers: string[]
}

export interface ServiceArea {
  area: string
  title: string
  tagline: string
  heroText: string
  whoFor: string[]
  situations: string[]
  whatWeDo: string[]
  whatYouGet: string[]
  whenMakesSense: string[]
  photos: ServicePhoto[]
  subServices: SubService[]
  relatedCaseTags: string[]
  ctaText: string
  inDevelopment?: boolean
}

export const serviceAreas: ServiceArea[] = [
  {
    area: 'medtech-healthtech-ai',
    title: 'MedTech / HealthTech /\nAI Consulting',
    tagline: 'From product to market — built on clinical reality',
    heroText: 'Strong technology creates real value in healthcare only when it is aligned with how healthcare systems actually operate. We help MedTech and HealthTech companies understand their real buyers, validate clinical assumptions, navigate regulatory requirements, and structure market entry so that pilots convert to adoption.',
    whoFor: [
      'MedTech, HealthTech founders, and AI developers',
      'Early-stage and scaling startups',
      'Corporate innovation teams evaluating health technology',
      'Investors assessing healthcare technologies',
    ],
    situations: [
      'A product or MVP exists, but the real buyer is unclear',
      'Investors struggle to understand the medical logic',
      'Strong technology but weak clinical adoption',
      'Product does not fit real clinical workflows',
      'Pilots stall and do not convert to paid contracts',
      'Entering a new market — regulatory requirements are unclear',
    ],
    whatWeDo: [
      'Assess clinical relevance and real-world use cases',
      'Validate product hypotheses across healthcare systems',
      'Analyse regulatory and institutional pathways (EU MDR, MENA, Ukraine, CIS)',
      'Structure value propositions for clinicians, healthcare systems, payers, and investors',
      'Support pilot design and negotiations with healthcare institutions',
      'Prepare investor-facing materials grounded in medical and system logic',
      'Accompany projects from early concept to scale-up',
    ],
    whatYouGet: [
      'A clearly defined and realistic market focus',
      'A product aligned with healthcare workflows and incentives',
      'Reduced risk of failed pilots and stalled adoption',
      'A credible, system-level investment narrative',
      'A structured roadmap based on how healthcare actually operates',
    ],
    whenMakesSense: [
      'Pre-seed to Series A stages',
      'Transition from MVP to real-world pilots',
      'Entry into new healthcare markets or geographies',
      'Preparation for institutional or public-sector buyers',
    ],
    photos: [
      { src: '/images/services/medtech-01.jpg', tooltip: 'Clinical workflow analysis session with a MedTech product team' },
      { src: '/images/services/medtech-02.jpg', tooltip: 'Pilot structuring and go-to-market planning workshop' },
      { src: '/images/services/medtech-03.jpg', tooltip: 'Regulatory pathway review for EU MDR market entry' },
    ],
    subServices: [
      {
        slug: 'clinical-validation',
        title: 'Clinical Validation Advisory',
        description: 'Designing and structuring clinical validation studies that satisfy regulatory and buyer requirements, not just academic standards.',
        whoNeedsThis: [
          'MedTech companies preparing for CE marking or regulatory submission',
          'AI developers needing clinical evidence for procurement conversations',
          'Startups designing pilot studies that must convert to commercial contracts',
        ],
        delivers: [
          'Clinical study design recommendations',
          'Endpoint selection and sample size rationale',
          'Site selection criteria and investigator briefing framework',
          'Evidence package structure for regulatory submission',
          'Gap analysis against target buyer evidence requirements',
        ],
      },
      {
        slug: 'regulatory-advisory',
        title: 'Regulatory Pathway Advisory',
        description: 'Mapping the fastest credible regulatory route for your device or software in EU, MENA, Ukraine, and CIS markets.',
        whoNeedsThis: [
          'Companies entering Europe needing EU MDR pathway clarity',
          'MedTech firms considering MENA or Eastern European market entry',
          'AI-as-a-medical-device developers understanding SaMD classification',
        ],
        delivers: [
          'Regulatory classification analysis',
          'Pathway comparison and timeline estimates',
          'Required documentation checklist',
          'Notified Body / regulatory agency recommendations',
          'Risk mitigation for complex classification decisions',
        ],
      },
      {
        slug: 'market-entry-medtech',
        title: 'Market Entry Strategy',
        description: 'Designing a market entry approach built on how healthcare procurement and clinical adoption actually work in your target market.',
        whoNeedsThis: [
          'MedTech companies entering a market where they lack local knowledge',
          'Scaling companies planning geographic expansion',
          'Investors evaluating market sizing for health technology',
        ],
        delivers: [
          'Buyer landscape and procurement channel mapping',
          'Competitive positioning analysis',
          'Partnership and distribution channel options',
          'Pricing and reimbursement landscape',
          'Market entry sequencing recommendations',
        ],
      },
      {
        slug: 'pilot-design',
        title: 'Pilot Design & Structuring',
        description: 'Designing pilots built to convert — with clear success criteria, stakeholder alignment, and scale-up logic from the start.',
        whoNeedsThis: [
          'MedTech companies running their first institutional pilot',
          'Companies whose pilots are stalling without conversion',
          'Organisations seeking to attract institutional co-investors or co-investigators',
        ],
        delivers: [
          'Pilot protocol and implementation plan',
          'Success criteria and outcome framework',
          'Stakeholder map and engagement plan',
          'Scale-up trigger criteria and roadmap',
          'Yield modelling and financial projections',
        ],
      },
      {
        slug: 'investor-materials',
        title: 'Investor Materials — Healthcare',
        description: 'Building the clinical and market narrative that healthcare investors actually need — evidence-anchored investment arguments, not generic pitch decks.',
        whoNeedsThis: [
          'MedTech founders preparing for fundraising',
          'CEOs facing investor diligence on clinical and market questions',
          'Companies whose pitch is strong on technology but weak on healthcare market logic',
        ],
        delivers: [
          'Clinical evidence narrative and positioning',
          'Market sizing methodology and defensible figures',
          'Competitive landscape and differentiation analysis',
          'Regulatory and reimbursement pathway summary for investors',
          'Q&A preparation for clinical and market due diligence',
        ],
      },
    ],
    relatedCaseTags: ['medtech'],
    ctaText: "Let's talk about your product",
  },

  {
    area: 'medical-business-consulting',
    title: 'Medical Business Consulting',
    tagline: 'Sound financial logic for medical assets',
    heroText: 'Medical businesses succeed when clinical excellence is supported by strong structure, sound economics, and controlled operational risk. Behind many struggling, overvalued, or unstable medical projects lies the same issue: decisions made without a clear understanding of financial logic, operational capacity, and market reality. We work with medical businesses to make them investable, transparent, and manageable.',
    whoFor: [
      'Clinic and hospital owners',
      'Healthcare investors and family offices',
      'Management and executive teams of medical organisations',
      'Buyers and sellers of medical assets',
    ],
    situations: [
      'Launching a new clinic or medical centre — uncertain on financial structure',
      'Preparing for investment or partnership — need credible financials and projections',
      'Selling or bringing in a new shareholder — need an objective valuation',
      'Operational inefficiencies and cost overruns eating into margin',
      'M&A transactions requiring medical due diligence',
      'Financial and operational transparency is lacking',
    ],
    whatWeDo: [
      'Business planning and financial modelling',
      'Feasibility studies for new healthcare projects',
      'Medical and operational due diligence',
      'Business valuation (DCF, comparables, asset-based)',
      'Launch support and operational setup for new clinics',
      'Operational and management audits',
      'M&A transaction support — buy-side and sell-side',
    ],
    whatYouGet: [
      'A realistic, numbers-driven view of your project or asset',
      'Reduced investment and operational risks',
      'A clear and defensible project valuation',
      'Readiness for negotiations with investors or partners',
      'A structured, controllable operating model',
    ],
    whenMakesSense: [
      'Launch or scale-up of a medical business',
      'Ownership or governance changes',
      'Crisis, stagnation, or restructuring',
      'Preparation for sale or merger',
    ],
    photos: [
      { src: '/images/services/medical-business-01.jpg', tooltip: 'Financial model review for a multi-speciality clinic launch' },
      { src: '/images/services/medical-business-02.jpg', tooltip: 'Operational due diligence at a regional hospital network' },
      { src: '/images/services/medical-business-03.jpg', tooltip: 'M&A structuring session for a healthcare acquisition' },
    ],
    subServices: [
      {
        slug: 'business-planning',
        title: 'Business Planning & Financial Modelling',
        description: 'Building business plans and financial models that reflect how medical businesses actually perform — not optimistic projections.',
        whoNeedsThis: [
          'Founders planning a new clinic or medical centre',
          'Operators seeking funding and needing credible financials',
          'Investors evaluating a healthcare business opportunity',
        ],
        delivers: [
          '3–5 year financial model (P&L, cash flow, balance sheet)',
          'Assumptions documentation and sensitivity analysis',
          'Business plan narrative',
          'KPI and operational benchmark framework',
          'Investor presentation support',
        ],
      },
      {
        slug: 'due-diligence',
        title: 'Medical & Operational Due Diligence',
        description: 'Comprehensive due diligence on medical assets covering clinical quality, regulatory compliance, financial integrity, and operational risk.',
        whoNeedsThis: [
          'Investors evaluating a healthcare acquisition',
          'Buyers considering a clinic or hospital purchase',
          'Shareholders entering an existing medical business',
        ],
        delivers: [
          'Clinical quality and standards assessment',
          'Regulatory and licensing review',
          'Financial due diligence summary',
          'Operational risk assessment',
          'Deal-breaker issues summary and recommendations',
        ],
      },
      {
        slug: 'valuation',
        title: 'Medical Business Valuation',
        description: 'Independent valuation of medical assets using methodology appropriate to the asset type, market context, and intended purpose.',
        whoNeedsThis: [
          'Owners preparing for sale or shareholder entry',
          'Investors needing an independent valuation opinion',
          'Courts and dispute resolution requiring expert valuation',
        ],
        delivers: [
          'Valuation report with methodology documentation',
          'DCF, market comparables, and asset-based approaches as relevant',
          'Adjustments for medical-specific factors',
          'Scenario analysis (base, upside, stress)',
          'Expert opinion letter if required',
        ],
      },
      {
        slug: 'ma-support',
        title: 'M&A Advisory — Healthcare',
        description: 'Buy-side and sell-side advisory for transactions involving medical assets — from target identification through to close.',
        whoNeedsThis: [
          'Healthcare investors seeking acquisition targets',
          'Clinic owners considering a sale or merger',
          'Private equity firms with healthcare portfolio interests',
        ],
        delivers: [
          'Target identification and screening (buy-side)',
          'Seller positioning and information memorandum (sell-side)',
          'Due diligence support',
          'Deal structure recommendations',
          'Negotiation support and transaction advisory',
        ],
      },
      {
        slug: 'operational-audit',
        title: 'Operational Audit & Efficiency Review',
        description: 'Structured audit of medical business operations — identifying inefficiencies, risks, and improvement opportunities.',
        whoNeedsThis: [
          'Clinic owners facing margin pressure',
          'Investors reviewing underperforming portfolio assets',
          'Management teams preparing for restructuring',
        ],
        delivers: [
          'Operational process mapping',
          'Cost structure analysis',
          'Revenue leakage identification',
          'Staff productivity benchmarks',
          'Prioritised improvement recommendations',
        ],
      },
    ],
    relatedCaseTags: ['business'],
    ctaText: 'Discuss your business challenge',
  },

  {
    area: 'public-health-systems',
    title: 'Public Health Consulting',
    tagline: 'Where public interest meets market dynamics',
    heroText: 'Public healthcare systems are shaped by the interaction of policy, funding, regulation, and market actors. Large-scale healthcare decisions increasingly sit at the intersection of public interest and market dynamics — where governments, international organisations, pharmaceutical companies, manufacturers, and distributors operate within the same system constraints. We work at this intersection, supporting system-level decisions that align public healthcare priorities with realistic implementation and market access logic.',
    whoFor: [
      'Ministries of health and public health authorities',
      'Public healthcare institutions and regulators',
      'International and multilateral organisations',
      'Global and local pharmaceutical companies',
      'Medical device manufacturers',
      'Medical education and training bodies',
      'Healthcare distributors and market access teams',
    ],
    situations: [
      'Lack of integrated data for system-level decisions',
      'Need to assess population health needs and service gaps',
      'Designing national or regional healthcare programmes',
      'Evaluating technologies, medicines, or services for system inclusion',
      'Market access strategy within public healthcare systems',
      'Aligning industry solutions with public priorities and constraints',
      'Public-private partnership and reimbursement pathways',
    ],
    whatWeDo: [
      'Needs assessment and resource mapping',
      'Analysis of epidemiology, healthcare utilisation, and system capacity',
      'Evaluation of technologies, medicines, and services for public system relevance',
      'Feasibility, sustainability, and budget impact assessment',
      'Design of system-level programmes and transformation architectures',
      'Support for market access strategies within public healthcare frameworks',
      'Facilitation between public authorities, international organisations, and industry stakeholders',
    ],
    whatYouGet: [
      'Evidence-based system and market access decisions',
      'Reduced risk of misalignment between public needs and industry solutions',
      'Clear prioritisation and inclusion logic for technologies and services',
      'Strong, data-backed positioning for public and private stakeholders',
      'Programmes and initiatives that can be realistically implemented and sustained',
    ],
    whenMakesSense: [
      'National or regional healthcare reforms',
      'Launch of large-scale public health programmes',
      'Entry of new technologies or medicines into public systems',
      'Market access strategy for regulated healthcare markets',
      'Public-private partnership and reimbursement design',
    ],
    photos: [
      { src: '/images/services/public-health-01.jpg', tooltip: 'Health needs assessment in a regional healthcare system' },
      { src: '/images/services/public-health-02.jpg', tooltip: 'Stakeholder facilitation workshop with public health authorities' },
      { src: '/images/services/public-health-03.jpg', tooltip: 'Programme design and budget impact analysis session' },
    ],
    subServices: [
      {
        slug: 'needs-assessment',
        title: 'Needs Assessment & Resource Mapping',
        description: 'Data-driven analysis of health needs, current resource distribution, and gap identification for evidence-based programme design.',
        whoNeedsThis: [
          'International donors designing programmes in new geographies',
          'Ministries of health conducting baseline assessments',
          'NGOs and implementers seeking to target interventions effectively',
        ],
        delivers: [
          'Health needs assessment report',
          'Resource mapping (facilities, workforce, equipment)',
          'Gap analysis and priority matrix',
          'Regional and sub-regional variation analysis',
          'Executive summary and donor briefing format',
        ],
      },
      {
        slug: 'hta-cost-effectiveness',
        title: 'HTA & Cost-Effectiveness Analysis',
        description: 'Structured health technology assessment and cost-effectiveness analysis to support inclusion, reimbursement, and formulary decisions.',
        whoNeedsThis: [
          'Pharma companies seeking national formulary inclusion',
          'Medical device manufacturers pursuing reimbursement listing',
          'Health authorities evaluating technologies for public coverage',
        ],
        delivers: [
          'HTA dossier preparation and review',
          'Cost-effectiveness model (decision-analytic)',
          'Budget impact analysis',
          'Comparator and clinical evidence synthesis',
          'HTA submission support',
        ],
      },
      {
        slug: 'program-design',
        title: 'Health Programme Design',
        description: 'End-to-end design of national and regional health programmes — from needs evidence through implementation architecture.',
        whoNeedsThis: [
          'International donors commissioning programme design',
          'Ministries designing new national health initiatives',
          'NGO consortia structuring programme proposals',
        ],
        delivers: [
          'Programme design document',
          'Theory of change and results framework',
          'Operational feasibility assessment',
          'Stakeholder mapping and engagement plan',
          'Budget and resource requirements',
        ],
      },
      {
        slug: 'market-access-strategy',
        title: 'Market Access Strategy',
        description: 'Strategic support for pharma and medical device companies navigating public reimbursement and procurement systems.',
        whoNeedsThis: [
          'Pharma companies entering new public health markets',
          'Medical device manufacturers targeting public procurement',
          'Companies reviewing or rebuilding their market access approach',
        ],
        delivers: [
          'Public payer landscape and decision-maker mapping',
          'Reimbursement pathway analysis',
          'Stakeholder positioning strategy',
          'Value proposition for public payer audiences',
          'Engagement plan and timeline',
        ],
      },
      {
        slug: 'ppp-reimbursement',
        title: 'Public-Private Partnership & Reimbursement Design',
        description: 'Structuring PPP models and co-financing arrangements that align public health objectives with private sector participation.',
        whoNeedsThis: [
          'Governments designing PPP frameworks for healthcare infrastructure',
          'Private companies seeking co-financing or concession arrangements',
          'International organisations supporting PPP policy development',
        ],
        delivers: [
          'PPP model options analysis',
          'Risk allocation and incentive structure design',
          'Reimbursement framework recommendations',
          'Stakeholder negotiation support',
          'Legal and regulatory framework review',
        ],
      },
    ],
    relatedCaseTags: ['public-health'],
    ctaText: 'Discuss your programme or market access challenge',
  },

  {
    area: 'donor-partnerships',
    title: 'Institutional & Development Healthcare Projects in Ukraine',
    tagline: 'Structured, managed entry into a complex system',
    heroText: 'Entering the Ukrainian healthcare system requires a clear understanding of local system logic, even when strong funding and good intentions are in place. Ukraine is not a blank field for healthcare interventions — it is a complex system shaped by institutional constraints, data gaps, informal practices, and post-war realities. We provide a structured, managed entry into the Ukrainian healthcare sector for international donors and development partners.',
    whoFor: [
      'International donors and foundations',
      'Development agencies (bilateral and multilateral)',
      'Multilateral organisations (UN agencies, World Bank, EBRD)',
      'International NGOs and consortia',
      'Global institutional stakeholders supporting healthcare initiatives in Ukraine',
    ],
    situations: [
      'International donor entering Ukraine or re-engaging post-2022',
      'Large-scale system-level health programme requiring local implementation capacity',
      'Multi-stakeholder projects requiring coordination across government, civil society, and private sector',
      'Post-crisis and wartime interventions requiring rapid analytical grounding',
    ],
    whatWeDo: [
      'End-to-end project management for large health programmes',
      'Data collection and analytical support',
      'Needs and resource assessment',
      'Verification and validation of project hypotheses',
      'Legal and regulatory assessment for compliance with Ukrainian healthcare legislation',
      'Design of interventions and project architectures',
      'Implementation support and operational oversight',
      'Selection and coordination of relevant expert teams',
      'Ongoing communication between donors, public authorities, and implementers',
    ],
    whatYouGet: [
      'Deep system understanding that prevents costly design errors',
      'Data-driven analysis that is credible to both donors and local authorities',
      'Multi-disciplinary team management without coordination overhead',
      'Professional networking that opens doors closed to external organisations',
      'Risk reduction through early identification of implementation barriers',
      'Translation of strategy into programmes that are actually implementable',
    ],
    whenMakesSense: [
      'Entry of international donors and development partners into Ukraine',
      'Large-scale or system-level healthcare programmes',
      'Multi-stakeholder and multi-institutional projects',
      'Post-crisis and wartime healthcare interventions',
    ],
    photos: [
      { src: '/images/services/institutional-01.jpg', tooltip: 'Programme inception workshop with international donor partners' },
      { src: '/images/services/institutional-02.jpg', tooltip: 'Field assessment in regional healthcare facilities in Ukraine' },
      { src: '/images/services/institutional-03.jpg', tooltip: 'Expert coordination meeting for a multi-stakeholder health programme' },
    ],
    subServices: [
      {
        slug: 'needs-assessment-institutional',
        title: 'Needs Assessment for Institutional Programmes',
        description: 'Rigorous needs and gap analysis designed to anchor institutional programme design in evidence and local system realities.',
        whoNeedsThis: [
          'International donors designing programmes in Ukraine',
          'Development agencies conducting baseline assessments',
          'NGO consortia preparing programme proposals',
        ],
        delivers: [
          'Needs assessment report with regional breakdown',
          'Gap analysis and priority matrix',
          'Data source inventory and quality assessment',
          'Stakeholder landscape mapping',
          'Programme design recommendations',
        ],
      },
      {
        slug: 'project-management',
        title: 'Programme & Project Management',
        description: 'Full project management for complex, multi-stakeholder health programmes — from inception through reporting.',
        whoNeedsThis: [
          'Donors seeking local implementation capacity',
          'International organisations running programmes without sufficient local staff',
          'Consortia requiring coordination support',
        ],
        delivers: [
          'Programme workplan and monitoring framework',
          'Expert team coordination',
          'Stakeholder engagement management',
          'Risk register and mitigation tracking',
          'Progress reporting and donor communication',
        ],
      },
      {
        slug: 'donor-reporting',
        title: 'Donor Reporting & Accountability',
        description: 'Structured donor reporting, results documentation, and accountability frameworks for institutional health programmes.',
        whoNeedsThis: [
          'Implementing organisations managing donor-funded health programmes',
          'Consortia needing harmonised reporting across partners',
          'Organisations strengthening their M&E and accountability systems',
        ],
        delivers: [
          'Results framework and indicator definitions',
          'Data collection and verification systems',
          'Periodic progress reports (quarterly, annual)',
          'End-of-programme evaluation support',
          'Lessons learned documentation',
        ],
      },
      {
        slug: 'system-evaluation',
        title: 'Health System Evaluation',
        description: 'Comprehensive evaluation of health system performance, programme outcomes, and reform progress for institutional decision-making.',
        whoNeedsThis: [
          'Donors evaluating programme impact',
          'Governments assessing reform progress',
          'International organisations conducting system reviews',
        ],
        delivers: [
          'Evaluation design and methodology',
          'Mixed-methods data collection',
          'Analysis and interpretation',
          'Evaluation report with recommendations',
          'Stakeholder dissemination support',
        ],
      },
    ],
    relatedCaseTags: ['institutional'],
    ctaText: 'Discuss your institutional engagement',
  },

  {
    area: 'research-evidence',
    title: 'Research & Evidence',
    tagline: 'Rigorous evidence for complex decisions',
    heroText: 'This service area page is currently being developed. We are preparing detailed content about our research and evidence capabilities.',
    whoFor: [],
    situations: [],
    whatWeDo: [],
    whatYouGet: [],
    whenMakesSense: [],
    photos: [],
    subServices: [],
    relatedCaseTags: ['research'],
    ctaText: 'Contact us to discuss your research needs',
    inDevelopment: true,
  },

  {
    area: 'education-training',
    title: 'Education & Training',
    tagline: 'Building capability across healthcare organisations',
    heroText: 'This service area page is currently being developed. We are preparing detailed content about our education and training programmes.',
    whoFor: [],
    situations: [],
    whatWeDo: [],
    whatYouGet: [],
    whenMakesSense: [],
    photos: [],
    subServices: [],
    relatedCaseTags: ['education'],
    ctaText: 'Contact us to discuss training programmes',
    inDevelopment: true,
  },
]
