'use client'
import { useState } from 'react'
import Image from 'next/image'
import { X, ZoomIn } from 'lucide-react'

interface Props {
  photos: string[]
}

export default function PhotoLightbox({ photos }: Props) {
  const [active, setActive] = useState<number | null>(null)

  if (!photos || photos.length === 0) return null

  return (
    <>
      {/* Photo grid */}
      <div className="my-8 space-y-3">
        {photos.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="group relative w-full block overflow-hidden bg-offwhite"
            style={{ aspectRatio: '16/9' }}
            aria-label="Expand photo"
          >
            <Image
              src={src}
              alt={`Photo ${i + 1}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 700px"
            />
            <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 p-2">
                <ZoomIn size={20} className="text-navy" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox overlay */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 bg-navy/95 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 transition-colors"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <div
            className="relative max-w-4xl w-full max-h-[90vh]"
            style={{ aspectRatio: '16/9' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[active]}
              alt={`Photo ${active + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          {photos.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActive(i) }}
                  className={`w-2 h-2 transition-colors ${
                    i === active ? 'bg-white' : 'bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Photo ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
