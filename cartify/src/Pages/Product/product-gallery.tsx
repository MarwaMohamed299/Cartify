import { useEffect, useState } from 'react';
import axios from "axios";
import { Link, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from './product-card';
import type { Root } from './types';
import ApiLoader from '../../components/Shared/ApiLoader';
export default function ProductGallery() {
  const { brandId } = useParams<'brandId'>();
  const [searchParams] = useSearchParams();
  const brand = brandId ?? (searchParams.get('brand') || null);
  const query = searchParams.get('q')?.trim() ?? '';
  const searchTerm = query.toLowerCase();
  const [result, setResult] = useState<{ brand: string | null; products: Root[] | null } | null>(null);

  useEffect(() => {
    axios.get<{ data: Root[] }>('https://ecommerce.routemisr.com/api/v1/products', {
      params: brand ? { brand } : undefined,
    }).then(({ data }) => {
      setResult({ brand, products: data.data });
    }).catch(() => {
      setResult({ brand, products: null });
    });
  }, [brand]);

  const currentResult = result?.brand === brand ? result : null;
  const products = searchTerm && currentResult?.products
    ? currentResult.products.filter(({ title, brand, category }) =>
        [title, brand?.name, category?.name].some((value) => value?.toLowerCase().includes(searchTerm)),
      )
    : currentResult?.products;

  return (
    <div className='container mx-auto p-4 bg-light text-dark'>
        <div className='d-flex flex-wrap gap-2 justify-content-between align-items-center'>
          <h1 className='h4 text-dark m-0'>{query ? `Search results for “${query}”` : brand ? 'Products by brand' : 'Products'}</h1>
          <div className='d-flex gap-2'>
            {brand && <Link to='/products' className='btn btn-outline-secondary btn-sm'>Clear brand filter</Link>}
            {query && <Link to='/products' className='btn btn-outline-secondary btn-sm'>Clear search</Link>}
            <Link to='/brands' className='btn btn-outline-primary btn-sm'>Browse Brands</Link>
          </div>
        </div>
        {currentResult === null && <ApiLoader label='Loading products' />}
        {products === null && <p className='alert alert-warning mt-3' role='alert'>Could not load products.</p>}
        {products?.length === 0 && <p className='mt-3'>No products found.</p>}
        <div className='row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 mt-1'>
          {products?.map((product) => (
            <div className='col' key={product.id}>
              <ProductCard props={product} />
            </div>
          ))}
        </div>
    </div>
  )
}
