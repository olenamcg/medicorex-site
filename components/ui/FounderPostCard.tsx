import Link from 'next/link'
import PhotoPlaceholder from './PhotoPlaceholder'
import { ArrowRight, Clock } from 'lucide-react'
import { formatDate, readingTime } from '@/lib/utils'
import type { BlogPost } from '@/content/blog'

export default function FounderPostCard({ post }: { post: BlogPost }) {
  const mins = readingTime(post.excerpt + ' ' + (post.body || ''))
  return (
    <article className="card group p-6 flex flex-col md:flex-row gap-6 h-full">
      {/* Cover image placeholder */}
      <div className="md:w-48 flex-shrink-0">
        <div className="w-full md:w-48 h-32 rounded-xl bg-gradient-to-br from-navy to-blue/60 flex items-center justify-center">
          <span className="text-white/30 text-xs font-gilroy font-600">Cover image</span>
        </div>
      </div>
      <div className="flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="tag-blue">{post.category}</span>
          <span className="text-dark/40 text-xs flex items-center gap-1">
            <Clock size={11} /> {mins} min read
          </span>
        </div>
        <h3 className="font-gilroy font-700 text-navy text-base mb-2 group-hover:text-blue transition-colors">
          {post.title}
        </h3>
        <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PhotoPlaceholder size="sm" className="w-7 h-7 rounded-full" />
            <span className="text-xs font-gilroy font-600 text-dark/60">Olena Chernenko · {formatDate(post.publishedAt)}</span>
          </div>
          <Link href={`/blog/${post.slug}`} className="text-blue text-sm font-gilroy font-600 flex items-center gap-1 hover:gap-2 transition-all">
            Read <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  )
}
