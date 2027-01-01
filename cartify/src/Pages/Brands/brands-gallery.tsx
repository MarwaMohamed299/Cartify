import axios from "axios"
import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import BrandCard from './brand-card';
import type { Root } from './types';
import ApiLoader from '../../components/Shared/ApiLoader';

export default function BrandsGallery() {
    const [brands, setBrands] = useState<Root[] | null>(null);
    const [loadFailed, setLoadFailed] = useState(false);

    useEffect(() => {
        axios.get<{ data: Root[] }>('https://ecommerce.routemisr.com/api/v1/brands').then(({ data }) => {
            setBrands(data.data);
        }).catch(() => {
            setLoadFailed(true);
        });
    }, []);
    return (
        <div className='container mx-auto p-4 bg-light text-dark'>
            <div className='d-flex justify-content-between align-items-center'>
                <h1 className='h4 text-dark m-0'>Brands</h1>
                <Link to='/products' className='btn btn-outline-secondary btn-sm'>All Products</Link>
            </div>
            {brands === null && !loadFailed && <ApiLoader label='Loading brands' />}
            {loadFailed && <p className='alert alert-warning mt-3' role='alert'>Could not load brands.</p>}
            {brands?.length === 0 && <p className='mt-3'>No brands found.</p>}
            <div className='row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 mt-1'>
                {brands?.map((brand) => (
                    <div className='col' key={brand._id}>
                        <BrandCard brand={brand} />
                    </div>
                ))}
            </div>
        </div>
    )
}
