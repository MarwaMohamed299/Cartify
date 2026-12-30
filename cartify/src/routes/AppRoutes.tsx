import { createBrowserRouter, redirect } from "react-router-dom";
import ProductDetails from "../components/Product/product-details";
import ProductGallery from "../components/Product/product-gallery";
import BrandsGallery from "../components/Brands/brands-gallery";
import NotFound from "../components/Shared/NotFound";
import MainLayout from "../Layouts/MainLayout/MainLayout";

export const render =  createBrowserRouter([
  { path: "/",
    element: <MainLayout />,
    children: [
    {
      index: true,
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
    },
    {
      path: "*",
      element: <NotFound />
    },
    ]
  },
]);

