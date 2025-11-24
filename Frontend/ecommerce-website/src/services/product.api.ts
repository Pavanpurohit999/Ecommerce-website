import { axiosClient } from "@/lib/axiosClient";
import { type Product } from "@/types/Product";

interface ProductsResponse {
  statuscode: number;
  message: string;
  success: boolean;
  data: Product[];
}

interface SingleProductResponse {
  statuscode: number;
  message: string;
  success: boolean;
  data: Product;
}

export const getProducts = async (): Promise<Product[]> => {
  const res = await axiosClient.get<ProductsResponse>("/products/");
  return res.data.data;
};

export const getProductById = async (id: string): Promise<Product> => {
  const res = await axiosClient.get<SingleProductResponse>(
    `/products/product/${id}`
  );
  return res.data.data;
};
