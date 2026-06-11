import Link from 'next/link'
import { Mail, Linkedin, Youtube, Facebook, Globe } from 'lucide-react'

function UkraineFlag() {
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block flex-shrink-0">
      <rect width="18" height="6.5" fill="#005BBB"/>
      <rect y="6.5" width="18" height="6.5" fill="#FFD500"/>
    </svg>
  )
}

const serviceLinks = [
  { href: '/services/medtech-healthtech-ai',       label: 'MedTech / HealthTech / AI' },
  { href: '/services/public-health-systems',       label: 'Public Health Systems' },
  { href: '/services/medical-business-consulting', label: 'Medical Business Consulting' },
  { href: '/services/research-evidence',           label: 'Research & Evidence' },
  { href: '/services/education-training',          label: 'Education & Training' },
  { href: '/services/donor-partnerships',          label: 'Institutional & Development Projects' },
]

const companyLinks = [
  { href: '/consultants',   label: 'Our Team' },
  { href: '/cases',         label: 'Case Studies' },
  { href: '/blog',          label: "Founder's Blog" },
  { href: '/insights',      label: 'Insights' },
  { href: '/opportunities', label: 'Opportunities' },
  { href: '/partnerships',  label: 'Partners' },
  { href: '/media',         label: 'Media' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white">
      <div className="section-wrapper pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 pb-12 border-b border-white/10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* MediCorexGroup */}
            <div className="mb-1 flex items-center gap-2">
              <span className="font-gilroy font-900 text-white text-xl tracking-tight">MediCorexGroup</span>
              <span className="flex items-center gap-1 text-white/40 text-xs font-gilroy font-600">
                <Globe size={11} className="text-teal" />
                Global
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-2">
              International healthcare advisory firm. Strategy, analytics, and implementation across MedTech, public health, and medical business.
            </p>
            <ul className="space-y-0 mb-6">
              <li className="flex items-center gap-2 py-1.5">
                <Linkedin size={13} className="flex-shrink-0 text-teal" />
                <a href="https://www.linkedin.com/company/108649933/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">
                  MediCorexGroup
                </a>
              </li>
            </ul>

            {/* MedCapitalGroup */}
            <div className="mb-1 flex items-center gap-2">
              <span className="font-gilroy font-900 text-white/70 text-base tracking-tight">MedCapitalGroup</span>
              <UkraineFlag />
            </div>
            <p className="text-white/40 text-xs mb-2">Ukraine track · МедКапіталГруп</p>
            <ul className="space-y-0">
              <li className="flex items-center gap-2 py-1.5">
                <Linkedin size={13} className="flex-shrink-0 text-teal" />
                <a href="https://www.linkedin.com/company/79022710/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">
                  MedCapitalGroup
                </a>
              </li>
              <li className="flex items-center gap-2 py-1.5">
                <Facebook size={13} className="flex-shrink-0 text-teal" />
                <a href="https://www.facebook.com/medcapitalgroup" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">
                  MedCapitalGroup
                </a>
              </li>
              <li className="flex items-center gap-2 py-1.5">
                <Youtube size={13} className="flex-shrink-0 text-teal" />
                <a href="https://www.youtube.com/@chernenko-olena" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">
                  Founder's Talks
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-gilroy font-700 text-white/90 text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-0">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-1.5 text-white/50 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-gilroy font-700 text-white/90 text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-0">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-1.5 text-white/50 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-gilroy font-700 text-white/90 text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-0 text-sm text-white/50">
              <li className="flex items-center gap-2 py-1.5">
                <Mail size={14} className="flex-shrink-0 text-teal" />
                <a href="mailto:info@mcg.com.ua" className="hover:text-white transition-colors">
                  info@mcg.com.ua
                </a>
              </li>
              <li className="flex items-center gap-2 py-1.5">
                <Linkedin size={14} className="flex-shrink-0 text-teal" />
                <a href="https://www.linkedin.com/in/olena-chernenko-064317160/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Olena Chernenko
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary text-xs px-4 py-2.5 w-full justify-center">
                Request a Call
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs">
          <p>© {year} MediCorexGroup. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/ukraine" className="hover:text-white/60 transition-colors">Ukraine</Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-white/60 transition-colors">Contact</Link>
            <span>·</span>
            <span>EN | UK</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
