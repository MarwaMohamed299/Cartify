import { Link } from 'react-router-dom'
import type { Root } from './types'

export default function BrandCard({ brand }: { brand: Root }) {
  return (
    <div className='card h-100 shadow-sm'>
      <div className='ratio ratio-4x3'>
        <img src={brand.image} alt='' className='card-img-top object-fit-contain p-3' />
      </div>
      <div className='card-body d-flex flex-column text-start'>
        <h2 className='card-title h5 text-body'>{brand.name}</h2>
        <Link className='btn btn-primary mt-auto' to={`/brands/${encodeURIComponent(brand._id)}`}>
          View Products
        </Link>
      </div>
    </div>
  )
}
