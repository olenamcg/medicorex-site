'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    image: '/images/slide1.jpg',
    thesis: 'Healthcare strategy where it counts.',
    subtitle: 'We advise MedTech founders, investors, and health systems on decisions that determine whether projects succeed at scale.',
    buttonText: 'Explore Services',
    buttonLink: '/services',
  },
  {
    image: '/images/slide2.jpg',
    thesis: 'Advisory grounded in real system knowledge.',
    subtitle: 'Not generic frameworks. Deep institutional understanding of how healthcare actually works.',
    buttonText: 'Our Approach',
    buttonLink: '/services',
  },
  {
    image: '/images/slide3.jpg',
    thesis: 'Complex programmes. Delivered.',
    subtitle: 'End-to-end management of multi-stakeholder health programmes for international donors and agencies.',
    buttonText: 'View Cases',
    buttonLink: '/cases',
  },
  {
    image: '/images/slide4.jpg',
    thesis: 'Ukraine advisory that understands the context.',
    subtitle: 'MedCapitalGroup operates where others cannot — with real knowledge of the system, institutions, and wartime realities.',
    buttonText: 'Ukraine Track',
    buttonLink: '/ukraine',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrent(index)
      setIsTransitioning(false)
    }, 300)
  }, [isTransitioning])

  const next = useCallback(() => {
    goTo((current + 1) % slides.length)
  }, [current, goTo])

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length)
  }, [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] overflow-hidden bg-gray-900">
      {/* Images */}
      {slides.map((slide, index) => (
        <div key={index} className={`absolute inset-0 transition-opacity duration-700 ${index === current ? 'opacity-100' : 'opacity-0'}`}>
          <Image src={slide.image} alt={slide.thesis} fill className="object-cover" priority={index === 0} />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Content — aligned with navbar via section-wrapper */}
      <div className="relative z-10 h-full w-full flex flex-col justify-center">
        <div className={`section-wrapper transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6 max-w-3xl">
            {slides[current].thesis}
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            {slides[current].subtitle}
          </p>
          <div>
            <Link href={slides[current].buttonLink} className="inline-block bg-white text-gray-900 px-8 py-3 text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors">
              {slides[current].buttonText}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrow buttons */}
      <button onClick={prev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 transition-colors text-white" aria-label="Previous slide">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M13 4L7 10L13 16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
      <button onClick={next} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 transition-colors text-white" aria-label="Next slide">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7 4L13 10L7 16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button key={index} onClick={() => goTo(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === current ? 'bg-white w-8' : 'bg-white/50'}`} aria-label={`Go to slide ${index + 1}`} />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 md:right-16 z-20 text-white/60 text-sm">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  )
}
