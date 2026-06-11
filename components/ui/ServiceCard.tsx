import Link from 'next/link'
import { ArrowRight, LucideIcon } from 'lucide-react'

interface Props {
  href: string
  title: string
  description: string
  icon: LucideIcon
  tag?: string
  dark?: boolean
}

export default function ServiceCard({ href, title, description, icon: Icon, tag, dark }: Props) {
  return (
    <Link href={href} className={`group block rounded-2xl p-6 border transition-all duration-300 h-full ${
      dark
        ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
        : 'bg-white border-gray-100 hover:border-blue/30 hover:shadow-md'
    }`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
        dark ? 'bg-teal/20' : 'bg-blue/10'
      }`}>
        <Icon size={20} className={dark ? 'text-teal' : 'text-blue'} />
      </div>

      {tag && (
        <span className={`text-xs font-gilroy font-700 uppercase tracking-wider mb-2 block ${
          dark ? 'text-teal' : 'text-blue'
        }`}>
          {tag}
        </span>
      )}

      <h3 className={`font-gilroy font-700 text-base mb-2 group-hover:text-blue transition-colors ${
        dark ? 'text-white' : 'text-navy'
      }`}>
        {title}
      </h3>

      <p className={`text-sm leading-relaxed mb-4 ${dark ? 'text-white/50' : 'text-dark/60'}`}>
        {description}
      </p>

      <span className={`flex items-center gap-1 text-sm font-gilroy font-600 group-hover:gap-2 transition-all ${
        dark ? 'text-teal' : 'text-blue'
      }`}>
        Learn more <ArrowRight size={14} />
      </span>
    </Link>
  )
}
