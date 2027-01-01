import axios from "axios";
import type { Root } from "./types";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ApiLoader from "../../components/Shared/ApiLoader";
import { Breadcrumbs } from "@heroui/react";

export default function ProductDetails() {
  const { productId } = useParams();
  const [productDetails, setProductDetails] = useState<Root | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProductDetailsById(productId);
  }, [productId]);

  async function getProductDetailsById(
    productId: string | undefined,
  ): Promise<Root> {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${productId}`,
      );
      console.log("Product details:", response.data.data);
      setProductDetails(response.data.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching product details:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) return <ApiLoader label="Loading product details" />;

  return (
    <>
      <Breadcrumbs aria-label="Breadcrumb">
        <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
        <Breadcrumbs.Item href="/products">Products</Breadcrumbs.Item>
        <Breadcrumbs.Item>{productDetails?.title}</Breadcrumbs.Item>
      </Breadcrumbs>

      <div className="container py-4 text-start">
        <div className="card shadow-sm p-3 p-md-4">
          <div className="row align-items-center g-4">
            <div className="col-md-5">
              <img
                src={productDetails?.imageCover}
                alt={productDetails?.title}
                className="img-fluid rounded-3"
              />
            </div>
            <div className="col-md-7">
              <h1 className="h2 text-body fw-bold mb-3">
                {productDetails?.title}
              </h1>
              <p className="fs-4 fw-bold mb-3">{productDetails?.price}</p>
              <p className="text-body-secondary mb-0">
                {productDetails?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
