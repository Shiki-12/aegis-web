import { useLanguage } from '../contexts/LanguageContext'
import type { Lang } from '../i18n/types'

interface LanguageSwitcherProps {
  compact?: boolean
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage()

  const renderBtn = (code: Lang, label: string) => {
    const active = lang === code
    return (
      <button
        type="button"
        aria-pressed={active}
        aria-label={code === 'en' ? t.header.switchToEn : t.header.switchToId}
        onClick={() => setLang(code)}
        className={`min-h-[38px] min-w-[38px] px-2.5 font-mono-tech text-[11px] transition ${
          active ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
        } ${compact ? 'min-h-[42px] min-w-[44px]' : ''}`}
      >
        {label}
      </button>
    )
  }

  return (
    <div
      className="inline-flex items-stretch border border-[var(--border)]"
      role="group"
      aria-label={t.header.languageSwitcher}
    >
      {renderBtn('en', 'EN')}
      <span className="w-px self-stretch bg-[var(--border)]" aria-hidden="true" />
      {renderBtn('id', 'ID')}
    </div>
  )
}
