import { createBrowserRouter, redirect } from "react-router-dom";
import ProductDetails from "../Pages/Product/product-details";
import ProductGallery from "../Pages/Product/product-gallery";
import BrandsGallery from "../Pages/Brands/brands-gallery";
import NotFound from "../components/Shared/NotFound";
import MainLayout from "../Layouts/MainLayout";
import Login from "../components/Auth/Login";
import Register from "../components/Auth/Register";
import ForgotPassword from "../components/Auth/ForgotPassword";
import AuthLayout from "../Layouts/AuthLayout";

export const render = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "signup", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
    ],
  },
  {
    path: "/",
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
        element: <BrandsGallery />,
      },
      {
        path: "/brands/:brandId",
        element: <ProductGallery />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
