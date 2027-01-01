import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/auth'
import BrandLink from './BrandLink'
import './storefront-chrome.css'

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { token, logout } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q') ?? ''

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/login', { replace: true })
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    setMenuOpen(false)
    navigate({ pathname: '/products', search: term ? new URLSearchParams({ q: term }).toString() : '' })
  }

  return (
    <header className='storefront-header bg-white'>
      <div className='storefront-utility border-bottom'>
        <div className='storefront-container d-flex align-items-center justify-content-between gap-3 py-2'>
          <Link to='/brands'><i className='fa-solid fa-tags me-2' aria-hidden='true' />Explore our brands</Link>
          <div className='d-flex align-items-center gap-3'>
            <Link className='d-none d-sm-inline' to='/forgot-password'>Account help</Link>
            {!token && <Link to='/signup'><i className='fa-solid fa-user-plus me-2 d-none d-sm-inline' aria-hidden='true' />Sign up</Link>}
          </div>
        </div>
      </div>
      <nav className='navbar navbar-expand-lg py-3' aria-label='Main navigation'>
        <div className='storefront-container storefront-nav w-100'>
          <div className='storefront-logo'><BrandLink onClick={() => setMenuOpen(false)} /></div>
          <form className='storefront-search d-flex align-items-center rounded-pill p-1' role='search' onSubmit={handleSearch}>
            <input
              key={query}
              className='form-control bg-transparent border-0 rounded-pill'
              type='search'
              name='q'
              aria-label='Search products, brands, and categories'
              placeholder='Search products, brands, and categories'
              defaultValue={query}
            />
            <button className='btn storefront-account rounded-circle' type='submit' aria-label='Search'>
              <i className='fa-solid fa-magnifying-glass' aria-hidden='true' />
            </button>
          </form>
          <button
            className='navbar-toggler'
            type='button'
            aria-controls='main-navigation'
            aria-expanded={menuOpen}
            aria-label='Toggle navigation'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className='navbar-toggler-icon' />
          </button>
          <div id='main-navigation' className={menuOpen ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
            <ul className='navbar-nav align-items-stretch align-items-lg-center gap-1 gap-lg-2 text-start'>
              <li className='nav-item'>
                <NavLink className='nav-link px-3' to='/products' onClick={() => setMenuOpen(false)}>Shop</NavLink>
              </li>
              <li className='nav-item'>
                <NavLink className='nav-link px-3' to='/brands' onClick={() => setMenuOpen(false)}>Brands</NavLink>
              </li>
              <li className='nav-item mt-2 mt-lg-0 ms-lg-2'>
                {token ? (
                  <button className='btn storefront-account storefront-account-outline rounded-pill w-100 px-3' type='button' onClick={handleLogout}>Log out</button>
                ) : (
                  <Link className='btn storefront-account rounded-pill w-100 px-3' to='/login' onClick={() => setMenuOpen(false)}>
                    <i className='fa-regular fa-user me-2' aria-hidden='true' />Sign in
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
