import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { GITHUB_REPO_URL, type ModulePreviewId } from '../data/aegisContent'
import { useLanguage } from '../contexts/LanguageContext'
import { ModuleMiniPreview } from './AegisMockups'

export function ModulesIndexSection() {
  const { t } = useLanguage()
  const listRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<ModulePreviewId | null>(null)
  const quickX = useRef<gsap.QuickToFunc | null>(null)
  const quickY = useRef<gsap.QuickToFunc | null>(null)

  useEffect(() => {
    if (!previewRef.current) return
    const ctx = gsap.context(() => {
      quickX.current = gsap.quickTo(previewRef.current, 'x', { duration: 0.38, ease: 'power3.out' })
      quickY.current = gsap.quickTo(previewRef.current, 'y', { duration: 0.38, ease: 'power3.out' })
    }, listRef)

    return () => ctx.revert()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!listRef.current || !quickX.current || !quickY.current) return
    const rect = listRef.current.getBoundingClientRect()
    const offsetX = e.clientX - rect.left + 28
    const offsetY = e.clientY - rect.top - 120
    const clampedX = Math.min(Math.max(offsetX, 0), Math.max(rect.width - 360, 0))
    const clampedY = Math.min(Math.max(offsetY, -40), Math.max(rect.height - 220, 0))
    quickX.current(clampedX)
    quickY.current(clampedY)
  }

  return (
    <section
      id="modules"
      className="relative bg-[var(--bg)] py-[var(--section-pad)] text-[var(--ink)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--border)] pb-8 lg:grid-cols-12">
          <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)] lg:col-span-3">
            {t.modules.index}
          </span>
          <h2 className="reveal-heading heading-h2 lg:col-span-7">
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">
                {t.modules.heading}
                <sup className="font-mono-tech ml-2 text-[14px] font-normal text-[var(--ink-muted)]">
                  ({String(t.modules.items.length).padStart(2, '0')})
                </sup>
              </span>
            </span>
          </h2>
          <div className="lg:col-span-2 lg:justify-self-end">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink)]"
            >
              <span>{t.modules.source}</span>
              <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredId(null)}
          className="relative"
        >
          <div
            ref={previewRef}
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden aspect-[4/3] w-[340px] overflow-hidden transition-opacity duration-300 lg:block ${
              hoveredId ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            {hoveredId && <ModuleMiniPreview id={hoveredId} />}
          </div>

          <ul className="m-0 list-none p-0">
            {t.modules.items.map((mod, idx) => {
              const previewId = mod.id as ModulePreviewId
              const isDimmed = hoveredId !== null && hoveredId !== previewId
              const isHovered = hoveredId === previewId
              return (
                <li
                  key={mod.id}
                  onMouseEnter={() => setHoveredId(previewId)}
                  onFocus={() => setHoveredId(previewId)}
                  onBlur={() => setHoveredId(null)}
                  className={`border-b border-[var(--border)] transition-opacity duration-300 ${
                    isDimmed ? 'opacity-35' : 'opacity-100'
                  }`}
                >
                  <a
                    href="#scenarios"
                    className={`group flex flex-col gap-3 py-7 transition-colors md:flex-row md:items-center md:gap-6 md:py-8 ${
                      isHovered ? 'bg-[#edeae3]/[0.03]' : ''
                    }`}
                  >
                    <span className="font-mono-tech w-10 shrink-0 text-[12px] text-[var(--ink-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <h3 className="flex-1 text-[clamp(26px,3.6vw,60px)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)] transition-transform duration-300 ease-out group-hover:translate-x-3">
                      {mod.title}
                    </h3>

                    <span className="text-[14px] text-[var(--ink-muted)] md:w-[14%] md:shrink-0">
                      {mod.category}
                    </span>

                    <span className="text-[14px] text-[var(--ink)] md:w-[24%] md:shrink-0">
                      {mod.tech}
                    </span>

                    <span className="font-mono-tech text-[12px] text-[var(--ink-muted)] md:w-[6%] md:shrink-0">
                      2027
                    </span>

                    <span
                      className="hidden text-2xl leading-none text-[var(--ink)] transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:inline-block md:w-[4%] md:text-right"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
