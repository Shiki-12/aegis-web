import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ShowcaseReel } from './components/ShowcaseReel'
import { OverviewSection } from './components/OverviewSection'
import { ModulesIndexSection } from './components/ModulesIndexSection'
import { FeaturedScenariosSection } from './components/FeaturedScenariosSection'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { MarqueeSection } from './components/MarqueeSection'
import { DevlogSection } from './components/DevlogSection'
import { FooterSection } from './components/FooterSection'
import { useLatestRelease } from './hooks/useLatestRelease'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const release = useLatestRelease()
  const [menuOpen, setMenuOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  /* Lenis Smooth Scroll synced with GSAP ticker + ScrollTrigger */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  /* Lock scroll while fullscreen editorial menu is open */
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenisRef.current?.start()
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* Master GSAP Motion Choreography (scoped in gsap.context) */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      /* 1. Hero Entrance (Slate hairline + masked headline + wordmark) */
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

      /* 2. Showcase Reel Scale (0.94 -> 1.0 on scroll) */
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

      /* 3. Overview Word-by-Word Scroll Scrub Opacity */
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

      /* 4. Stats & Capability Rows Reveal */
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

      /* 5. Featured Cards Inner Parallax */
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

      /* 6. Capabilities Rows */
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

      /* 7. Devlog Cards */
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

  const handleNavigate = (href: string) => {
    if (href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const target = document.querySelector(href)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.1 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header
        release={release}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection release={release} onPreviewClick={() => handleNavigate('#showcase')} />
        <ShowcaseReel />
        <OverviewSection />
        <ModulesIndexSection />
        <FeaturedScenariosSection />
        <CapabilitiesSection />
        <MarqueeSection />
        <DevlogSection />
      </main>

      <FooterSection release={release} onNavigate={handleNavigate} />
    </div>
  )
}

export default App
