import { useState, type ReactNode } from 'react'
import { AuthContext } from './auth'

const tokenKey = 'cartify.auth.token'

export default function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey))

  function updateToken(nextToken: string) {
    localStorage.setItem(tokenKey, nextToken)
    setToken(nextToken)
  }

  function logout() {
    localStorage.removeItem(tokenKey)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, updateToken, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
