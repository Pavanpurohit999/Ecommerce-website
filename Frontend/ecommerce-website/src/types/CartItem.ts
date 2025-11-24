import type { ProductCategory } from "./Product";

export interface CartItem {
  _id: string; // product id
  title: string;
  image: string;
  productCategory: ProductCategory;
  price: number;
  cartQuantity: number;
}
