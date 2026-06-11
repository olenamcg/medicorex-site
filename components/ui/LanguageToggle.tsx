'use client'
import { useState } from 'react'

interface Props {
  bodyUk: string
  bodyEn: string
  excerptUk?: string
  excerptEn?: string
}

function renderBody(text: string) {
  return text.split('\n\n').map((para, i) => (
    <p key={i} className="mb-4 text-dark/80 leading-relaxed">{para.trim()}</p>
  ))
}

export default function LanguageToggle({ bodyUk, bodyEn, excerptUk, excerptEn }: Props) {
  const [lang, setLang] = useState<'uk' | 'en'>('uk')

  return (
    <div>
      {/* Toggle bar */}
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
        <span className="text-xs font-gilroy font-700 uppercase tracking-wider text-dark/40">Language</span>
        <div className="flex">
          <button
            onClick={() => setLang('uk')}
            className={`px-3 py-1 text-xs font-gilroy font-700 border transition-colors ${
              lang === 'uk'
                ? 'bg-navy text-white border-navy'
                : 'bg-white text-dark/50 border-gray-200 hover:border-navy/30'
            }`}
          >
            Українська
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 text-xs font-gilroy font-700 border-t border-b border-r transition-colors ${
              lang === 'en'
                ? 'bg-navy text-white border-navy'
                : 'bg-white text-dark/50 border-gray-200 hover:border-navy/30'
            }`}
          >
            English
          </button>
        </div>
        {lang === 'en' && (
          <span className="text-xs text-dark/30 italic">Machine-assisted translation</span>
        )}
      </div>

      {/* Body text */}
      <div className="prose-advisory">
        {renderBody(lang === 'uk' ? bodyUk : bodyEn)}
      </div>
    </div>
  )
}
