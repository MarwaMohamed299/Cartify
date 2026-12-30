import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className='border-top bg-body-tertiary'>
      <div className='container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 px-3 px-md-4 py-4'>
        <p className='small text-body-secondary mb-0'>&copy; {new Date().getFullYear()} Cartify</p>
        <nav className='d-flex gap-3 small' aria-label='Footer navigation'>
          <Link className='link-body-emphasis link-offset-2' to='/products'>Products</Link>
          <Link className='link-body-emphasis link-offset-2' to='/brands'>Brands</Link>
        </nav>
      </div>
    </footer>
  )
}
