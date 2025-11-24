// src/pages/Checkout.tsx
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { placeOrder } from "@/services/order.api";
import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  // Redirect if not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");
  const [placing, setPlacing] = useState(false);

  const subTotal = items.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  const deliveryFee = subTotal > 500 ? 0 : 50;
  const total = subTotal + deliveryFee;

  if (items.length === 0) {
    return (
      <Container className="py-10">
        <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
      </Container>
    );
  }

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      alert("Enter your address before placing order");
      return;
    }

    if (paymentMethod === "online") {
      alert("Online payment is coming soon. Use Cash on Delivery for now.");
      return;
    }

    try {
      setPlacing(true);

      // Backend CreateOrder will:
      // - validate cart
      // - reduce product quantity
      // - create Order
      // - clear backend cart
      const res = await placeOrder();

      // Clear frontend cart (backend already cleared its copy)
      clearCart();

      // Navigate to success page with order data
      navigate("/order-success", {
        state: {
          total,
          order: res.data,
        },
      });
    } catch (error: any) {
      alert(error.response?.data?.message || "Order failed.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Address + Payment */}
        <div className="md:col-span-2 space-y-6">
          <div className="border rounded-lg p-5">
            <h2 className="font-semibold text-xl mb-3">Shipping Address</h2>
            <Input
              placeholder="Enter your full address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="border rounded-lg p-5">
            <h2 className="font-semibold text-xl mb-3">Payment Method</h2>

            <div className="flex flex-col space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span>Cash on Delivery</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={() => setPaymentMethod("online")}
                />
                <span>Online Payment (coming soon)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="border rounded-lg p-5 space-y-4 h-fit">
          <h2 className="font-semibold text-xl mb-3">Order Summary</h2>

          {items.map((item) => (
            <div key={item._id} className="flex justify-between text-sm">
              <p>
                {item.title} × {item.cartQuantity}
              </p>
              <p>₹{item.price * item.cartQuantity}</p>
            </div>
          ))}

          <hr />

          <div className="flex justify-between text-sm">
            <p>Subtotal</p>
            <p>₹{subTotal}</p>
          </div>

          <div className="flex justify-between text-sm">
            <p>Delivery Fee</p>
            <p>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</p>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-semibold">
            <p>Total</p>
            <p>₹{total}</p>
          </div>

          <Button
            className="w-full mt-4"
            onClick={handlePlaceOrder}
            disabled={placing}
          >
            {placing ? "Placing Order..." : "Place Order"}
          </Button>
        </div>
      </div>
    </Container>
  );
};

export default Checkout;
