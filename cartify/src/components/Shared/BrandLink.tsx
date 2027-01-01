import { Link } from 'react-router-dom'

export default function BrandLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link className='cartify-brand d-inline-flex align-items-center gap-2 text-decoration-none' to='/products' onClick={onClick}>
      <span className='cartify-brand-icon d-inline-flex align-items-center justify-content-center' aria-hidden='true'>
        <i className='fa-solid fa-bag-shopping' />
      </span>
      Cartify
    </Link>
  )
}
