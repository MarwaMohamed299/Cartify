import ProductCard from './product-card'
import axios from "axios";
export default function productGallery() {
    getAllProducts(){
        axios.get
    }
  return (
    <div className='container mx-auto p-4 bg-light text-dark'>
        Products
        <ProductCard props = {{ name: "Product 1", description: "This is product 1", price: 19.99 }} />
    </div>
  )
}
