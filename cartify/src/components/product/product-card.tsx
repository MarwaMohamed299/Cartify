
export default function productCard(props:any) {
    const [name, price, description] = [props.name, props.price, props.description]
  return (
    <div className='container mx-auto p-4 bg-danger text-white shadow rounded-3'>
        Product Card
        <h3>{name}</h3>
        <p>{description}</p>
        <p>${price.toFixed(2)}</p>
    </div>
  )
}
