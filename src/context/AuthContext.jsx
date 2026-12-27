import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  getCurrentSession,
  listenToAuthChanges,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function loadSession() {
      try {
        const currentSession = await getCurrentSession()

        if (mounted) {
          setSession(currentSession)
        }
      } catch (error) {
        console.error('Unable to load session:', error.message)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadSession()

    const { data } = listenToAuthChanges((_event, newSession) => {
      if (mounted) {
        setSession(newSession)
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      data.subscription.unsubscribe()
    }
  }, [])

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    isAuthenticated: Boolean(session),
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}