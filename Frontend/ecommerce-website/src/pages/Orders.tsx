import { useQuery } from "@tanstack/react-query";
import { getUserOrders } from "@/services/order.api";
import { Container } from "@/components/common/Container";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const Orders = () => {
  const {
    data: orders,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: getUserOrders,
  });

  if (isLoading) {
    return (
      <Container className="py-10">
        <p className="text-lg font-semibold">Loading your Orders...</p>
      </Container>
    );
  }

  if (isError || !orders || orders.length === 0) {
    return (
      <Container className="py-10">
        <p className="text-lg font-semibold">You have no orders yet.</p>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order: any) => (
          <Card key={order._id} className="p-4 border">
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Order ID: <span className="font-semibold">{order._id}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <p className="text-xl font-bold text-primary">
                  ₹{order.totalPrice}
                </p>
              </div>

              <hr className="my-3" />

              <div className="space-y-2">
                {order.items.map((item: any) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span>
                      {item.productId?.title || "Product Removed"} ×{" "}
                      {item.quantity}
                    </span>
                    <span>₹{item.priceAtPurchase * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-right">
                <Link
                  to={`/orders/order/${order._id}`}
                  className="text-sm text-primary underline"
                >
                  View Details →
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default Orders;
