import { Link } from 'react-router-dom'
import { useAuth } from '../../context/auth'
import BrandLink from './BrandLink'
import './storefront-chrome.css'

export default function Footer() {
  const { token } = useAuth()

  return (
    <footer className='storefront-footer text-start'>
      <div className='storefront-container py-5'>
        <div className='row gy-4 gx-lg-5'>
          <div className='col-12 col-lg-5'>
            <div className='storefront-footer-brand d-inline-flex bg-white rounded-3 px-3 py-2'>
              <BrandLink />
            </div>
            <p className='storefront-footer-intro small mt-3 mb-0'>Browse products and discover brands across fashion, electronics, and more.</p>
          </div>
          <nav className='col-6 col-sm-4 col-lg' aria-label='Shop links'>
            <h2 className='h6 fw-bold text-white mb-3'>Shop</h2>
            <ul className='list-unstyled d-grid gap-2 small mb-0'>
              <li><Link to='/products'>All products</Link></li>
              <li><Link to='/brands'>Brands</Link></li>
            </ul>
          </nav>
          {!token && (
            <nav className='col-6 col-sm-4 col-lg' aria-label='Account links'>
              <h2 className='h6 fw-bold text-white mb-3'>Account</h2>
              <ul className='list-unstyled d-grid gap-2 small mb-0'>
                <li><Link to='/login'>Sign in</Link></li>
                <li><Link to='/signup'>Create account</Link></li>
              </ul>
            </nav>
          )}
          <nav className='col-6 col-sm-4 col-lg' aria-label='Support links'>
            <h2 className='h6 fw-bold text-white mb-3'>Support</h2>
            <ul className='list-unstyled d-grid gap-2 small mb-0'>
              <li><Link to='/forgot-password'>Reset password</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className='storefront-footer-bottom border-top'>
        <div className='storefront-container py-3'>
          <p className='small mb-0'>&copy; {new Date().getFullYear()} Cartify</p>
        </div>
      </div>
    </footer>
  )
}
