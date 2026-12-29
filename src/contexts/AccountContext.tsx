import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  clearStoredToken,
  getAccountMe,
  getStoredToken,
  registerUnauthorizedHandler,
  setStoredToken,
  type AccountUser,
} from '../services/cloudApi'

interface AccountContextValue {
  token: string | null
  user: AccountUser | null
  isReady: boolean
  isAuthenticated: boolean
  setSession: (token: string, user: AccountUser) => void
  clearSession: () => void
  refreshUser: () => Promise<void>
}

const AccountContext = createContext<AccountContextValue>({
  token: null,
  user: null,
  isReady: false,
  isAuthenticated: false,
  setSession: () => {},
  clearSession: () => {},
  refreshUser: async () => {},
})

export function AccountProvider({ children }: { children: ReactNode }) {
  // Always initialize identically on SSR and first client hydration (zero React #418!)
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<AccountUser | null>(null)
  const [isReady, setIsReady] = useState(false)

  const clearSession = useCallback(() => {
    clearStoredToken()
    setToken(null)
    setUser(null)
  }, [])

  const setSession = useCallback((nextToken: string, nextUser: AccountUser) => {
    setStoredToken(nextToken)
    setToken(nextToken)
    setUser(nextUser)
  }, [])

  const refreshUser = useCallback(async () => {
    const activeToken = getStoredToken()
    if (!activeToken) {
      setToken(null)
      setUser(null)
      return
    }
    const nextUser = await getAccountMe(activeToken)
    setToken(activeToken)
    setUser(nextUser)
  }, [])

  useEffect(() => {
    registerUnauthorizedHandler(clearSession)

    const saved = getStoredToken()
    if (!saved) {
      setIsReady(true)
      return () => registerUnauthorizedHandler(null)
    }

    setToken(saved)
    getAccountMe(saved)
      .then((me) => {
        setUser(me)
      })
      .catch(() => {
        clearSession()
      })
      .finally(() => {
        setIsReady(true)
      })

    return () => registerUnauthorizedHandler(null)
  }, [clearSession])

  return (
    <AccountContext.Provider
      value={{
        token,
        user,
        isReady,
        isAuthenticated: Boolean(token && user),
        setSession,
        clearSession,
        refreshUser,
      }}
    >
      {children}
    </AccountContext.Provider>
  )
}

export function useAccount() {
  return useContext(AccountContext)
}
