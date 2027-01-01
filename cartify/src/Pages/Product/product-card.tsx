import { useNavigate } from "react-router-dom"
import type { Root } from "./types"


export default function ProductCard({ props }: { props: Root }) {
  const { title, price, description } = props
  let navigate = useNavigate()
  return (
    <div className='card h-100 shadow-sm'>
      <img src={props.imageCover} alt={title} className='card-img-top' />
      <div className='card-body d-flex flex-column text-start'>
        <h3 className='card-title h5'>{title}</h3>
        <p className='card-text'>{description}</p>
        <p className='mt-auto mb-0 fw-semibold'>${price.toFixed(2)}</p>
        <button className='btn btn-primary mt-2' onClick={() => navigate(`/products/${props.id}`)}>
          View Details
        </button>
      </div>
    </div>
  )
}
