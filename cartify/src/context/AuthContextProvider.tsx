import { useState, type ReactNode } from 'react'
import { AuthContext } from './auth'

const tokenKey = 'cartify.auth.token'

export default function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() =>
    sessionStorage.getItem(tokenKey) ?? localStorage.getItem(tokenKey),
  )

  function updateToken(nextToken: string, remember: boolean) {
    const storage = remember ? localStorage : sessionStorage
    const otherStorage = remember ? sessionStorage : localStorage
    storage.setItem(tokenKey, nextToken)
    otherStorage.removeItem(tokenKey)
    setToken(nextToken)
  }

  function logout() {
    sessionStorage.removeItem(tokenKey)
    localStorage.removeItem(tokenKey)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, updateToken, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
