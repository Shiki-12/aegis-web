import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroSection } from '../components/HeroSection'
import { ShowcaseReel } from '../components/ShowcaseReel'
import { OverviewSection } from '../components/OverviewSection'
import { ModulesIndexSection } from '../components/ModulesIndexSection'
import { FeaturedScenariosSection } from '../components/FeaturedScenariosSection'
import { CapabilitiesSection } from '../components/CapabilitiesSection'
import { MarqueeSection } from '../components/MarqueeSection'
import { DevlogSection } from '../components/DevlogSection'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

gsap.registerPlugin(ScrollTrigger)

interface HomePageProps {
  release: ReleaseInfo
  onScrollToId: (id: string) => void
}

export function HomePage({ release, onScrollToId }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.slate-item', {
        y: -12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: 'power3.out',
      })
      gsap.from('.hero-line', {
        yPercent: 108,
        duration: 1.05,
        stagger: 0.08,
        ease: 'power4.out',
        delay: 0.1,
      })
      gsap.from('.hero-aside', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.35,
      })
      gsap.from('.hero-wordmark-inner', {
        yPercent: 105,
        duration: 1.1,
        ease: 'power4.out',
        delay: 0.25,
      })

      gsap.fromTo(
        '.reel-scale-frame',
        { scale: 0.94 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#showcase',
            start: 'top 92%',
            end: 'center center',
            scrub: true,
          },
        }
      )

      gsap.fromTo(
        '.scrub-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-scrub',
            start: 'top 82%',
            end: 'bottom 52%',
            scrub: true,
          },
        }
      )

      gsap.from('.stat-item', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stat-item',
          start: 'top 88%',
          once: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('.reveal-heading').forEach((heading) => {
        const lines = heading.querySelectorAll('.reveal-line')
        if (!lines.length) return
        gsap.from(lines, {
          yPercent: 105,
          duration: 1.0,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('.featured-card').forEach((card) => {
        const inner = card.querySelector('.featured-parallax')
        if (!inner) return
        gsap.fromTo(
          inner,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })

      gsap.utils.toArray<HTMLElement>('.cap-row').forEach((row) => {
        gsap.from(row, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true,
          },
        })
      })

      gsap.from('.devlog-item', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#devlog .devlog-item',
          start: 'top 88%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef}>
      <HeroSection release={release} onPreviewClick={() => onScrollToId('#showcase')} />
      <ShowcaseReel release={release} />
      <OverviewSection />
      <ModulesIndexSection />
      <FeaturedScenariosSection />
      <CapabilitiesSection />
      <MarqueeSection />
      <DevlogSection />
    </div>
  )
}
