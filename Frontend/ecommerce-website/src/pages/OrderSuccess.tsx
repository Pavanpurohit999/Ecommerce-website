// src/pages/OrderSuccess.tsx
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "react-router-dom";

interface OrderSuccessState {
  total: number;
  order: {
    _id: string;
    totalPrice: number;
    createdAt: string;
  };
}

const OrderSuccess = () => {
  const location = useLocation();
  const state = location.state as OrderSuccessState | null;

  if (!state?.order) {
    return (
      <Container className="py-10 text-center">
        <h1 className="text-2xl font-bold mb-4">
          No order information available.
        </h1>
        <Link to="/">
          <Button>Go to Home</Button>
        </Link>
      </Container>
    );
  }

  const { order, total } = state;

  return (
    <Container className="py-10 text-center space-y-4">
      <h1 className="text-3xl font-bold text-green-600">
        Order Placed Successfully 🎉
      </h1>

      <p className="text-muted-foreground">
        Your order ID is <span className="font-mono">{order._id}</span>
      </p>

      <p className="text-lg">
        Total Paid: <span className="font-semibold">₹{total}</span>
      </p>

      <p className="text-sm text-muted-foreground">
        Placed on: {new Date(order.createdAt).toLocaleString()}
      </p>

      <div className="space-x-3 mt-6">
        <Link to="/orders">
          <Button variant="outline">View Orders</Button>
        </Link>
        <Link to="/">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    </Container>
  );
};

export default OrderSuccess;
