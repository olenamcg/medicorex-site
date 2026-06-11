export interface Consultant {
  slug: string
  name: string
  role: string
  bio: string
  expertise: string[]
  photo?: string
  linkedIn?: string
  isFounder?: boolean
  selectedCases?: string[]
}

export const consultants: Consultant[] = [
  {
    slug: 'olena-chernenko',
    name: 'Olena Chernenko',
    role: 'Founder & CEO',
    bio: 'Olena Chernenko is the founder and CEO of MediCorexGroup and MedCapitalGroup. She is a senior strategic advisor with extensive experience across healthcare systems, MedTech investment, and institutional health programmes. Olena leads the team and serves as the primary strategic advisor on the firm\'s most complex mandates.',
    expertise: [
      'Healthcare strategy & advisory',
      'MedTech investment and market entry',
      'Institutional health programmes',
      'Ukraine healthcare system',
      'Donor-funded project management',
    ],
    photo: '/images/consultants/olena-chernenko.jpg',
    linkedIn: 'https://www.linkedin.com/in/olena-chernenko-064317160/',
    isFounder: true,
  },
  {
    slug: 'svitlana-shevchenko',
    name: 'Svitlana Shevchenko',
    role: 'Leading Expert — Medical Clinic Administration',
    bio: 'Svitlana Shevchenko is a leading expert in the general administration of medical clinics. She specialises in building efficient patient routes and workflows, and in setting up and optimising call-centre operations for healthcare facilities.',
    expertise: [
      'Medical clinic administration',
      'Patient route & workflow design',
      'Call-centre setup and optimisation',
      'Operational efficiency in healthcare',
    ],
    photo: '/images/consultants/svitlana-shevchenko.jpg',
  },
  {
    slug: 'svitlana-shyian',
    name: 'Svitlana Shyian',
    role: 'Leading Expert — Financial Accounting & Audit',
    bio: 'Svitlana Shyian is a leading expert in financial accounting and audit within the healthcare sector. She advises medical businesses on financial audits, tax compliance, and financial reporting, helping organisations maintain rigorous financial governance.',
    expertise: [
      'Healthcare financial accounting',
      'Financial audits',
      'Tax advice and compliance',
      'Medical business financial governance',
    ],
    photo: '/images/consultants/svitlana-shyian.jpg',
  },
  {
    slug: 'natalia-bondarenko',
    name: 'Natalia Bondarenko (Bezmen)',
    role: 'Clinical Expertise Consultant',
    bio: 'Natalia Bondarenko brings deep clinical expertise to the MediCorexGroup team. She provides medical practice insights, supports healthcare analysis, and contributes strategic clinical input to projects requiring a rigorous understanding of clinical realities.',
    expertise: [
      'Clinical expertise and practice insights',
      'Healthcare system analysis',
      'Strategic clinical input',
      'Medical practice advisory',
    ],
    photo: '/images/consultants/natalia-bondarenko.jpg',
  },
  {
    slug: 'mario-takha',
    name: 'Mario Takha',
    role: 'Leading Expert — Radiology',
    bio: 'Mario Takha is a leading expert in radiology with experience designing and auditing local and national radiology programmes. He provides policy consulting and advisory support for healthcare organisations seeking to strengthen their radiology and medical imaging capabilities.',
    expertise: [
      'Radiology programme design',
      'Local and national radiology audits',
      'Medical imaging policy consulting',
      'Radiology service development',
    ],
    photo: '/images/consultants/mario-takha.jpg',
  },
  {
    slug: 'lyudmila-turova',
    name: 'Lyudmila Turova',
    role: 'Leading Consultant — Clinical Genetics',
    bio: 'Lyudmila Turova is a leading consultant in clinical genetics. She specialises in the design of genetic screening programmes and provides consultancy to both government bodies and private sector organisations on clinical genetics strategy and implementation.',
    expertise: [
      'Clinical genetics',
      'Genetic screening programme design',
      'Government sector genetics consultancy',
      'Private sector genetics advisory',
    ],
    photo: '/images/consultants/lyudmila-turova.jpg',
  },
]
