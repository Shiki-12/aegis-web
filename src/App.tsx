import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Header } from './components/Header'
import { FooterSection } from './components/FooterSection'
import { SeoHead } from './components/SeoHead'
import { AccountProvider } from './contexts/AccountContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { useLatestRelease } from './hooks/useLatestRelease'
import { HomePage } from './pages/HomePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { SecurityPage } from './pages/SecurityPage'
import { DownloadPage } from './pages/DownloadPage'
import { ChangelogPage } from './pages/ChangelogPage'
import { SupportPage } from './pages/SupportPage'
import { AccountPage } from './pages/AccountPage'
import { NotFoundPage } from './pages/NotFoundPage'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function App() {
  const release = useLatestRelease()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const isHome = location.pathname === '/'

  /* Lenis Smooth Scroll synced with GSAP ticker + ScrollTrigger (client only) */
  useEffect(() => {
    if (typeof window === 'undefined') return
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
    if (typeof document === 'undefined') return
    if (menuOpen) {
      lenisRef.current?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenisRef.current?.start()
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* Reset scroll cleanly on route changes (supports Lenis & native hash links) */
  useEffect(() => {
    if (typeof window === 'undefined') return
    setMenuOpen(false)

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        window.setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -88, duration: 0.8 })
          } else {
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }, 60)
        return
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    // Recalculate ScrollTrigger positions after route DOM mounts
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  const handleScrollTop = () => {
    if (typeof window === 'undefined') return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleScrollToId = (selector: string) => {
    if (typeof window === 'undefined') return
    const target = document.querySelector(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.0 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <LanguageProvider>
    <AccountProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <SeoHead pathname={location.pathname} />
        <Header
          release={release}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onScrollTop={handleScrollTop}
        />

        <main>
          <Routes>
            <Route path="/" element={<HomePage release={release} onScrollToId={handleScrollToId} />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/download" element={<DownloadPage release={release} />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <FooterSection release={release} onScrollTop={handleScrollTop} compact={!isHome} />
      </div>
    </AccountProvider>
    </LanguageProvider>
  )
}

export default App
