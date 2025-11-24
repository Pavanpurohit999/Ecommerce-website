import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSingleOrder } from "@/services/order.api";
import { Container } from "@/components/common/Container";

export default function OrderDetails() {
  const { orderId } = useParams();

  const {
    data: order,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getSingleOrder(orderId!),
  });

  if (isLoading) {
    return (
      <Container className="py-10">
        <p className="text-lg font-semibold">Loading order details...</p>
      </Container>
    );
  }

  if (isError || !order) {
    return (
      <Container className="py-10">
        <p className="text-lg font-semibold text-red-500">
          Failed to load order.
        </p>
      </Container>
    );
  }

  return (
    <Container className="py-10 space-y-6">
      <h1 className="text-3xl font-bold">Order Details</h1>

      <div className="border rounded-lg p-5 space-y-4">
        <p className="text-sm">
          <strong>Order ID:</strong> {order._id}
        </p>
        <p className="text-sm">
          <strong>Date:</strong>{" "}
          {new Date(order.createdAt).toLocaleDateString()}
        </p>
        <p className="text-lg font-semibold">
          <strong>Total Price:</strong> ₹{order.totalPrice}
        </p>
      </div>

      <h2 className="text-xl font-bold">Items</h2>

      <div className="space-y-4">
        {order.items.map((item: any) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 flex justify-between"
          >
            <div>
              <p className="font-semibold">
                {item.productId?.title || "Product Removed"}
              </p>
              <p className="text-sm text-muted-foreground">
                Qty: {item.quantity}
              </p>
            </div>

            <p className="font-semibold">
              ₹{item.priceAtPurchase * item.quantity}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}
