export type ProductCategory =
  | "Cars"
  | "Properties"
  | "Mobiles"
  | "Bikes"
  | "Electronics & Appliances"
  | "Commercial Vehicles & Spares"
  | "Furniture"
  | "Fashion"
  | "Books"
  | "Sports & Hobbies"
  | "Services";

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  productCategory: ProductCategory;
  quantity?: number;
}
