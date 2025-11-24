import { axiosClient } from "@/lib/axiosClient";

export const fetchCart = () => axiosClient.get("/carts");

export const addToCart = (productId: string) => {
  return axiosClient.post("/carts/add", { productId, quantity: 1 });
};

export const removeFromCart = (productId: string) => {
  return axiosClient.delete(`/carts/remove/${productId}`);
};

export const toggleCartQty = (
  productId: string,
  action: "increment" | "decrement"
) => axiosClient.patch(`/carts/toggle/${productId}/${action}`);
