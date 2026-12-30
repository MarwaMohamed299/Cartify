import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className='container py-5'>
      <div className='mx-auto col-sm-10 col-md-8'>
        <div className='border rounded-4 bg-body-tertiary px-3 px-md-5 py-5'>
          <p className='display-2 fw-bold text-primary mb-2'>404</p>
          <h1 className='h3 fw-bold text-body mt-0 mb-3'>Page not found</h1>
          <p className='text-body-secondary mb-4'>Check the address or return to the product catalog.</p>
          <Link className='btn btn-primary' to='/products'>
            <i className='fa-solid fa-arrow-left me-2' aria-hidden='true' />
            Back to products
          </Link>
        </div>
      </div>
    </main>
  )
}
