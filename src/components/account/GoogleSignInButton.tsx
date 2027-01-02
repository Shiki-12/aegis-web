import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

interface GoogleCredentialResponse {
  credential?: string
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string
            callback: (response: GoogleCredentialResponse) => void
            auto_select?: boolean
            cancel_on_tap_outside?: boolean
          }) => void
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: 'outline' | 'filled_black' | 'filled_blue'
              size?: 'large' | 'medium' | 'small'
              text?: 'continue_with' | 'signin_with' | 'signup_with'
              shape?: 'rectangular' | 'pill'
              width?: number
            }
          ) => void
        }
      }
    }
  }
}

interface GoogleSignInButtonProps {
  clientId: string
  onCredential: (credential: string) => void
  onError?: (msg: string) => void
}

const GSI_SCRIPT_ID = 'google-gsi-client-script'

export function GoogleSignInButton({ clientId, onCredential, onError }: GoogleSignInButtonProps) {
  const { t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const onCredentialRef = useRef(onCredential)
  onCredentialRef.current = onCredential
  const copyRef = useRef(t.account)
  copyRef.current = t.account

  useEffect(() => {
    if (typeof window === 'undefined' || !clientId) return

    const initButton = () => {
      if (!containerRef.current || !window.google?.accounts?.id) return
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (resp) => {
            if (resp.credential) {
              onCredentialRef.current(resp.credential)
            } else {
              onError?.(copyRef.current.googleMissing)
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        })
        containerRef.current.innerHTML = ''
        const containerWidth = Math.min(Math.max(containerRef.current.offsetWidth || 340, 240), 400)
        window.google.accounts.id.renderButton(containerRef.current, {
          theme: 'filled_black',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          width: containerWidth,
        })
        setLoaded(true)
      } catch {
        onError?.(copyRef.current.googleInit)
      }
    }

    if (window.google?.accounts?.id) {
      initButton()
      return
    }

    const existing = document.getElementById(GSI_SCRIPT_ID) as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', initButton)
      return () => existing.removeEventListener('load', initButton)
    }

    const script = document.createElement('script')
    script.id = GSI_SCRIPT_ID
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = initButton
    script.onerror = () => onError?.(copyRef.current.googleLoad)
    document.head.appendChild(script)
  }, [clientId, onError])

  return (
    <div className="flex w-full flex-col items-center">
      <div
        ref={containerRef}
        className={`flex min-h-[44px] w-full items-center justify-center ${loaded ? 'opacity-100' : 'opacity-60'}`}
      />
      {!loaded && (
        <span className="mt-1.5 font-mono-tech text-[9px] text-[var(--ink-muted)]">{t.account.googleLoading}</span>
      )}
    </div>
  )
}
