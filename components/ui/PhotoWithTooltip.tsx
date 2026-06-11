'use client'

import Image from 'next/image'

interface Photo {
  src: string
  tooltip: string
  alt?: string
}

interface Props {
  photo: Photo
  className?: string
}

export default function PhotoWithTooltip({ photo, className = '' }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-xl group ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt ?? photo.tooltip}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      {/* Caption overlay — slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-navy/85 via-navy/50 to-transparent pt-8 pb-4 px-4">
        <p className="text-white text-sm font-gilroy font-600 leading-snug drop-shadow">
          {photo.tooltip}
        </p>
      </div>
    </div>
  )
}
