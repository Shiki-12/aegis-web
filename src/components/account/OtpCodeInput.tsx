import { useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { fill } from '../../i18n'

interface OtpCodeInputProps {
  value: string
  onChange: (code: string) => void
  disabled?: boolean
}

export function OtpCodeInput({ value, onChange, disabled = false }: OtpCodeInputProps) {
  const { t } = useLanguage()
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? '')

  const updateDigit = (index: number, char: string) => {
    const clean = char.replace(/\D/g, '')
    if (!clean) {
      const next = digits.slice()
      next[index] = ''
      onChange(next.join(''))
      return
    }

    const next = digits.slice()
    next[index] = clean[clean.length - 1]
    onChange(next.join(''))

    if (index < 5) {
      refs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault()
      const next = digits.slice()
      next[index - 1] = ''
      onChange(next.join(''))
      refs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < 5) {
      refs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    e.preventDefault()
    onChange(pasted)
    const focusIndex = Math.min(pasted.length, 5)
    refs.current[focusIndex]?.focus()
  }

  return (
    <div className="grid grid-cols-6 gap-2 sm:gap-2.5" role="group" aria-label={t.account.otpGroup}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          disabled={disabled}
          value={digit}
          onChange={(e) => updateDigit(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          aria-label={fill(t.account.otpDigit, { n: index + 1 })}
          className="h-14 w-full border border-[var(--border)] bg-[var(--bg)] text-center font-mono text-2xl font-bold tabular-nums text-[var(--ink)] transition focus:border-[var(--ink)] focus:outline-none disabled:opacity-50"
        />
      ))}
    </div>
  )
}
