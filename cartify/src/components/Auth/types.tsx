import type { ReactNode } from 'react'

export interface AuthLayoutProps {
  title: string
  subtitle: string
  intro: ReactNode
  children: ReactNode
  variant?: 'signup' | 'reset'
}

export interface SocialButtonsProps {
  compact?: boolean
  onSelect: (provider: string) => void
}
