import { createContext, useContext } from 'react'

type AuthContextValue = {
  token: string | null
  updateToken: (token: string, remember: boolean) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthContextProvider.')
  return auth
}
