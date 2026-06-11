'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { ChevronDown, Menu, X, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const serviceLinks = [
  { href: '/services/medtech-healthtech-ai',       label: 'MedTech / HealthTech / AI' },
  { href: '/services/medical-business-consulting', label: 'Medical Business Consulting' },
  { href: '/services/public-health-systems',       label: 'Public Health Systems' },
  { href: '/services/research-evidence',           label: 'Research & Evidence' },
  { href: '/services/education-training',          label: 'Education & Training' },
  { href: '/services/donor-partnerships',          label: 'Institutional & Development Projects' },
]

const navLinks = [
  { href: '/services', label: 'Services', hasDropdown: true },
  { href: '/ukraine',  label: 'Ukraine' },
  { href: '/cases',    label: 'Cases' },
  { href: '/consultants', label: 'Consultants' },
  { href: '/blog',     label: 'Blog' },
  { href: '/media',    label: 'Media' },
  { href: '/opportunities', label: 'Opportunities' },
  { href: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [dropOpen, setDropOpen]   = useState(false)
  const [langOpen, setLangOpen]   = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false)
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white border-b border-gray-100', scrolled ? 'shadow-md' : '')}>
      <nav className="section-wrapper flex items-center justify-between h-24 md:h-28">

        <div className="flex items-center gap-8">
          <Link href="/" className="flex-shrink-0">
            <Image src="/images/logo-medicorexgroup.png" alt="MediCorexGroup" width={320} height={215} priority className="w-56 h-auto" />
          </Link>
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.hasDropdown ? (
                  <div ref={dropRef} className="relative">
                    <button onClick={() => setDropOpen((v) => !v)} className="flex items-center gap-1 px-3 py-2 text-navy/70 hover:text-navy font-gilroy font-600 text-sm transition-colors">
                      {link.label}
                      <ChevronDown size={14} className={cn('transition-transform', dropOpen && 'rotate-180')} />
                    </button>
                    {dropOpen && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                        <Link href="/services" onClick={() => setDropOpen(false)} className="block px-4 py-2 text-xs font-gilroy font-700 uppercase tracking-widest text-blue border-b border-gray-100 mb-1 hover:bg-offwhite">All Services</Link>
                        {serviceLinks.map((s) => (
                          <Link key={s.href} href={s.href} onClick={() => setDropOpen(false)} className="block px-4 py-2.5 text-sm font-gilroy font-600 text-dark hover:bg-offwhite hover:text-blue transition-colors">{s.label}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href={link.href} className="px-3 py-2 text-navy/70 hover:text-navy font-gilroy font-600 text-sm transition-colors">{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <div ref={langRef} className="relative">
            <button onClick={() => setLangOpen((v) => !v)} className="flex items-center gap-1.5 text-navy/60 hover:text-navy text-sm font-gilroy font-600 transition-colors px-2 py-1">
              <Globe size={14} />
              EN
              <ChevronDown size={12} className={cn('transition-transform', langOpen && 'rotate-180')} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden">
                <Link href="/" onClick={() => setLangOpen(false)} className="block px-4 py-2 text-sm font-gilroy font-600 text-navy hover:bg-offwhite">EN</Link>
                <Link href="/uk" onClick={() => setLangOpen(false)} className="block px-4 py-2 text-sm font-gilroy font-600 text-navy hover:bg-offwhite">UK</Link>
              </div>
            )}
          </div>
          <Link href="/contact" className="btn-primary text-xs px-4 py-2">Request a Call</Link>
        </div>

        <button className="lg:hidden text-navy p-2" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 pb-6">
          <div className="section-wrapper pt-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link href={link.href} onClick={() => setMenuOpen(false)} className="block py-2.5 px-2 text-white/80 hover:text-white font-gilroy font-600 text-base transition-colors">{link.label}</Link>
                {link.hasDropdown && (
                  <div className="pl-4 border-l border-white/10 ml-2 mb-2 space-y-1">
                    {serviceLinks.map((s) => (
                      <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)} className="block py-1.5 text-white/60 hover:text-white text-sm font-gilroy font-600">{s.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 flex items-center gap-3 border-t border-white/10 mt-3">
              <Link href="/" className="text-white/60 hover:text-white text-sm font-gilroy font-600">EN</Link>
              <span className="text-white/20">|</span>
              <Link href="/uk" className="text-white/60 hover:text-white text-sm font-gilroy font-600">UK</Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="ml-auto btn-primary text-xs px-4 py-2">Request a Call</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
