import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className='border-bottom bg-white'>
      <nav className='navbar navbar-expand-sm py-3' aria-label='Main navigation'>
        <div className='container px-3 px-md-4'>
          <Link to='/products' className='navbar-brand d-flex align-items-center gap-2 fw-bold' onClick={() => setMenuOpen(false)}>
            <span className='bg-primary text-white rounded-3 px-2' aria-hidden='true'>
              <i className='fa-solid fa-bag-shopping' />
            </span>
            Cartify
          </Link>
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
            <ul className='navbar-nav ms-auto gap-sm-3 text-start'>
              <li className='nav-item'>
                <NavLink className='nav-link fw-semibold' to='/products' onClick={() => setMenuOpen(false)}>Products</NavLink>
              </li>
              <li className='nav-item'>
                <NavLink className='nav-link fw-semibold' to='/brands' onClick={() => setMenuOpen(false)}>Brands</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
