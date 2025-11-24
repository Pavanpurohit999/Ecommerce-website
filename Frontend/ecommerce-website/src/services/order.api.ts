import { axiosClient } from "@/lib/axiosClient";

interface Order {
  _id: string;
  items: Array<{
    productId: string;
    quantity: number;
    priceAtPurchase: number;
  }>;
  totalPrice: number;
  createdAt: string;
}

interface OrderResponse {
  statuscode: number;
  message: string;
  success: boolean;
  data: Order;
}
export const placeOrder = async (): Promise<OrderResponse> => {
  const res = await axiosClient.post("/orders/create");
  return res.data;
};

export const getUserOrders = async (): Promise<Order[]> => {
  const res = await axiosClient.get("/orders/orders");
  return res.data.data;
};

export const getSingleOrder = async (orderId: string) => {
  const res = await axiosClient.get(`/orders/order/${orderId}`);
  return res.data.data;
};
