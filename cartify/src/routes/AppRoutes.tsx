import { createBrowserRouter, redirect } from "react-router-dom";
import ProductDetails from "../components/Product/product-details";
import ProductGallery from "../components/Product/product-gallery";
import BrandsGallery from "../components/Brands/brands-gallery";

export const render =  createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("/products"),
  },
  {
    path: "/products",
    element: <ProductGallery />,
  },
  {
    path: "/products/:productId",
    element: <ProductDetails />,
  },
  {
    path: "/brands",
    element: <BrandsGallery />
  },
  {
    path: '/brands/:brandId',
    element: <ProductGallery />
  }
]);

