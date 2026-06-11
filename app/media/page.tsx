import { ExternalLink, Mic, Video, BookOpen, Presentation } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getAllMediaMentions } from '@/lib/fetch'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Media',
  description: 'Press coverage, interviews, conference talks, and media appearances by Medicorex and Olena Chernenko.',
}

const typeIcon: Record<string, typeof Mic> = {
  'Article': BookOpen,
  'Interview': Mic,
  'TV/Radio/Podcast': Video,
  'Conference Talk': Presentation,
}

export default async function MediaPage() {
  const mediaMentions = await getAllMediaMentions()

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Media</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4">We in media</h1>
          <p className="text-lead text-white/60 max-w-xl">
            Articles, interviews, conference talks, and other public appearances.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          {/* Filter by type */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Article', 'Interview', 'TV/Radio/Podcast', 'Conference Talk'].map((t) => (
              <button key={t} className="px-3 py-1.5 rounded-lg text-sm font-gilroy font-600 border border-gray-200 text-dark/60 hover:border-blue hover:text-blue transition-all">
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mediaMentions.map((m) => {
              const Icon = typeIcon[m.type] || BookOpen
              return (
                <article key={m.slug} className="card group p-6 flex flex-col h-full">
                  <div className="h-32 rounded-xl bg-gradient-to-br from-navy to-blue/40 flex items-center justify-center mb-5">
                    <Icon size={32} className="text-white/30" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="tag-gray text-xs">{m.type}</span>
                    <span className="text-dark/40 text-xs">{m.year}</span>
                  </div>
                  <h3 className="font-gilroy font-700 text-navy text-sm mb-1 group-hover:text-blue transition-colors flex-1">
                    {m.title}
                  </h3>
                  <p className="text-dark/50 text-xs mb-3">{m.outlet}</p>
                  {m.description && <p className="text-dark/60 text-xs leading-relaxed mb-4">{m.description}</p>}
                  {m.url ? (
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue text-xs font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all mt-auto"
                    >
                      View <ExternalLink size={11} />
                    </a>
                  ) : (
                    <span className="text-dark/30 text-xs mt-auto">Link coming soon</span>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
