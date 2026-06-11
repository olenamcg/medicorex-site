export interface Testimonial {
  slug: string
  quote: string
  authorName: string
  authorRole: string
  company: string
  companyUrl?: string
  sourceType: 'LinkedIn Recommendation' | 'Verified Client' | 'Facebook' | 'Conference feedback'
  language: 'en' | 'uk'
  featured?: boolean
  date: string
}

export const testimonials: Testimonial[] = [
  {
    slug: 'vladi-transky-oxford-medical',
    quote: 'We have a good experience with Med Capital Group in different projects including acquisitions, strategy building, training of personnel and others. Always professional approach and good results!',
    authorName: 'Vladi Transky',
    authorRole: 'Owner',
    company: 'Oxford Medical Network',
    sourceType: 'Facebook',
    language: 'en',
    featured: true,
    date: '2025-08-22',
  },
  {
    slug: 'oleg-devinyak-uzhnu',
    quote: 'To find a window in a packed schedule and use it not for rest — but to deliver a seminar for medical students — is truly a good deed. To explain clearly and openly every step in starting your own medical business, sharing knowledge that entrepreneurs pay for, is a noble act. To motivate and energise for professional growth, and remain accessible for further contact — that is the act of a true leader. We sincerely thank Olena Chernenko for her kindness, leadership and inspiration, and hope to continue collaborating for many years ahead for the development of Ukrainian medicine.',
    authorName: 'Oleg Devinyak',
    authorRole: 'Acting Dean, Medical Faculty',
    company: 'Uzhhorod National University',
    companyUrl: 'https://www.facebook.com/groups/medUzhNU/',
    sourceType: 'Facebook',
    language: 'en',
    featured: true,
    date: '2025-04-17',
  },
  {
    slug: 'peter-konovalov-eleks',
    quote: 'It is very good that a professional medical consulting team has emerged in Ukraine. I worked with colleagues on various projects previously; now we are successfully collaborating as a team with MedCapitalGroup. Wishing you continued success!',
    authorName: 'Peter Konovalov',
    authorRole: 'CEO',
    company: 'Eleks',
    companyUrl: 'https://eleks.com',
    sourceType: 'Facebook',
    language: 'en',
    featured: true,
    date: '2021-04-28',
  },
  {
    slug: 'anna-leus-ekspertus',
    quote: 'We have been working with MedCapitalGroup — and specifically with Olena Chernenko and Natalia Obmok — for more than a year. It is hard to find better specialists in this field. They know the answers to every question, or they know who to ask, because they continuously build professional connections across government structures and business.',
    authorName: 'Anna Leus',
    authorRole: 'Head Editor, Special Products',
    company: 'Ekspertus Digital Publishing',
    sourceType: 'Facebook',
    language: 'en',
    featured: false,
    date: '2021-04-19',
  },
  {
    slug: 'olga-gladka-sports-clinic',
    quote: 'I launched a medical centre with Olena Chernenko\'s team. Previously I had worked with legal firms that produce template documents without understanding the organisation\'s structure or specialisation. The MedCapitalGroup specialists promptly and professionally set up HR accounting, created organisational and management documents, a quality system and infection control procedures — and provided a number of very valuable consultations. No question went unanswered. I understood that medical management is multifaceted and requires knowledge across many domains — specialist support is essential. I recommend this company to any doctor opening a private practice, as well as to medical centres and clinics.',
    authorName: 'Olga Gladka',
    authorRole: 'CEO',
    company: 'Ukrainian Sports Clinic',
    sourceType: 'Facebook',
    language: 'en',
    featured: true,
    date: '2021-04-15',
  },
  {
    slug: 'igor-chornokulskiy-alfa-medical',
    quote: 'A team of professionals offering a full range of services for medical business support. Very satisfied with the collaboration and would unequivocally recommend.',
    authorName: 'Igor Chornokulskiy',
    authorRole: 'Owner',
    company: 'Alfa Medical Clinic Network',
    sourceType: 'Facebook',
    language: 'en',
    featured: false,
    date: '2021-04-14',
  },
  {
    slug: 'testimonial-medtech-founder',
    quote: "Medicorex brought clarity to a question we'd been circling for months: who actually buys our product, and why. Their advisory was direct, specific, and grounded in how hospital procurement actually works — not how we hoped it worked. We restructured our go-to-market based on that work and it made a measurable difference.",
    authorName: 'CEO, MedTech Startup',
    authorRole: 'Chief Executive Officer',
    company: 'Digital diagnostics company (name withheld by request)',
    sourceType: 'Verified Client',
    language: 'en',
    featured: true,
    date: '2024-03-01',
  },
  {
    slug: 'testimonial-donor-programme',
    quote: "We engaged MedCapitalGroup for a needs assessment at very short notice in a complex operating environment. The quality of analysis was well above what we typically receive from advisory firms in this region. More importantly, the team understood the institutional context and produced findings we could actually use in our programme design.",
    authorName: 'Programme Director',
    authorRole: 'Programme Director, Health Systems',
    company: 'International development organisation (name withheld by request)',
    sourceType: 'Verified Client',
    language: 'en',
    featured: true,
    date: '2023-10-15',
  },
  {
    slug: 'testimonial-investor-due-diligence',
    quote: "The due diligence report they produced gave us confidence to proceed with an acquisition that our general advisory team would not have been able to properly evaluate. Medical asset valuation requires a very specific combination of clinical and financial understanding — Medicorex has it.",
    authorName: 'Partner, Healthcare Investment Fund',
    authorRole: 'Investment Partner',
    company: 'Private equity fund (name withheld by request)',
    sourceType: 'Verified Client',
    language: 'en',
    featured: true,
    date: '2024-06-20',
  },
]
