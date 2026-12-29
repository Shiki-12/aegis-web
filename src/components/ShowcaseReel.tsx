import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { ActionPlanMockup, AiChatMockup, DashboardMockup, FloatingPillMockup } from './AegisMockups'

type TabId = 'dashboard' | 'ai-chat' | 'action-plan' | 'floating-pill'

const TABS: Array<{ id: TabId; label: string; tc: string }> = [
  { id: 'dashboard', label: 'Dashboard', tc: '00:00:12:04' },
  { id: 'ai-chat', label: 'AI Chat', tc: '00:00:24:11' },
  { id: 'action-plan', label: 'Action Plan', tc: '00:00:36:19' },
  { id: 'floating-pill', label: 'Floating Pill', tc: '00:00:48:08' },
]

export function ShowcaseReel() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [isTourPlaying, setIsTourPlaying] = useState(false)
  const [frameTick, setFrameTick] = useState(4)

  useEffect(() => {
    if (!isTourPlaying) return

    const frameTimer = window.setInterval(() => {
      setFrameTick((t) => (t + 1) % 24)
    }, 250)

    const cycleTimer = window.setInterval(() => {
      setActiveTab((current) => {
        const idx = TABS.findIndex((t) => t.id === current)
        return TABS[(idx + 1) % TABS.length].id
      })
    }, 3600)

    return () => {
      window.clearInterval(frameTimer)
      window.clearInterval(cycleTimer)
    }
  }, [isTourPlaying])

  const activeMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0]
  const liveTc = `${activeMeta.tc.slice(0, 9)}${String(frameTick).padStart(2, '0')}`

  return (
    <section id="showcase" className="relative bg-[var(--bg)] pb-12 pt-8 md:pb-20 md:pt-14">
      <div className="editorial-container">
        {/* Scroll-linked scaled Showcase Frame (0.94 -> 1.0 via GSAP in HomePage.tsx) */}
        <div className="reel-scale-frame relative mx-auto origin-center overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
          {/* Viewfinder Corner Brackets (exact visual DNA from reference) */}
          <span className="vf-corner left-2 top-2 h-3 w-3 border-l border-t" />
          <span className="vf-corner right-2 top-2 h-3 w-3 border-r border-t" />
          <span className="vf-corner bottom-2 left-2 h-3 w-3 border-b border-l" />
          <span className="vf-corner bottom-2 right-2 h-3 w-3 border-b border-r" />

          {/* Top Bar: Switcher + Timecode Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)]/90 px-6 py-3.5 sm:px-8">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="AegisPC interface preview">
              {TABS.map((tab) => {
                const active = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setIsTourPlaying(false)
                      setActiveTab(tab.id)
                    }}
                    className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] transition ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'border border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--ink)]">
              TC {liveTc} · AEGIS V1.0.0
            </div>
          </div>

          {/* Interactive Media Canvas */}
          <div className="min-h-[420px] p-4 sm:min-h-[480px] sm:p-6 md:min-h-[540px] md:p-8">
            {activeTab === 'dashboard' && <DashboardMockup />}
            {activeTab === 'ai-chat' && <AiChatMockup />}
            {activeTab === 'action-plan' && <ActionPlanMockup />}
            {activeTab === 'floating-pill' && <FloatingPillMockup />}
          </div>

          {/* Bottom Timecode & Interactive Tour Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] bg-[var(--bg)]/95 px-6 py-3.5 sm:px-8">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              <span className={isTourPlaying ? 'tally-dot' : 'inline-block h-2 w-2 rounded-full bg-[#10b981]'} />
              <span className="text-[var(--ink)]">TC {liveTc} · AEGIS-CORE</span>
              <span className="hidden sm:inline">— {activeMeta.label.toUpperCase()} VIEW</span>
            </div>

            <button
              type="button"
              onClick={() => setIsTourPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono-tech text-[11px] text-[var(--ink)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)]"
            >
              {isTourPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Pause tour</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Play interactive tour</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
