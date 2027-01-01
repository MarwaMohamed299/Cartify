import { Link, Outlet } from 'react-router-dom'
import BrandLink from '../components/Shared/BrandLink'
import type { AuthLayoutProps, SocialButtonsProps } from '../components/Auth/types'
import '../components/Auth/auth.css'

export default function AuthLayout() {
  return (
    <div className="auth-shell">
      <Outlet />
    </div>
  )
}

export function AuthPage({ title, subtitle, intro, children, variant }: AuthLayoutProps) {
  return (
    <main className={`auth-page ${variant ? `auth-${variant}` : ''}`}>
      <aside className="auth-intro">{intro}</aside>
      <section className="auth-card" aria-labelledby="auth-title">
        <header className="auth-heading">
          <BrandLink />
          <h1 id="auth-title">{title}</h1>
          <p>{subtitle}</p>
        </header>
        {children}
        <Link className="auth-shop-link" to="/products"><i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to shopping</Link>
      </section>
    </main>
  )
}

export function SocialButtons({ compact, onSelect }: SocialButtonsProps) {
  return (
    <>
      <div className={`auth-social ${compact ? 'auth-social-inline' : ''}`}>
        {['Google', 'Facebook'].map((provider) => (
          <button key={provider} type="button" className="btn auth-outline" onClick={() => onSelect(provider)}>
            <i className={`fa-brands fa-${provider.toLowerCase()}`} aria-hidden="true" />
            {compact ? provider : `Continue with ${provider}`}
          </button>
        ))}
      </div>
      <div className="auth-divider">{compact ? 'or' : 'or continue with email'}</div>
    </>
  )
}

export function ResetIllustration() {
  return (
    <div className="auth-art" aria-hidden="true">
      <span className="auth-art-tile auth-art-left"><i className="fa-solid fa-envelope" /></span>
      <span className="auth-art-tile auth-art-center"><i className="fa-solid fa-lock" /></span>
      <span className="auth-art-tile auth-art-right"><i className="fa-solid fa-shield-halved" /></span>
    </div>
  )
}
