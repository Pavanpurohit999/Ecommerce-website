// src/pages/Cart.tsx
import { useCartStore } from "@/store/cartStore";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const navigate = useNavigate();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty 🛒</h1>
        <Button onClick={() => navigate("/products")}>Browse Products</Button>
      </Container>
    );
  }

  return (
    <Container className="py-10 space-y-10">
      <h1 className="text-3xl font-bold">Your Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* LEFT: CART ITEMS */}
        <div className="md:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between border rounded-lg p-4"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.productCategory}
                  </p>
                  <p className="font-semibold text-primary">₹{item.price}</p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <Button size="sm" onClick={() => decreaseQty(item._id)}>
                  -
                </Button>

                <span className="font-semibold">{item.cartQuantity}</span>

                <Button size="sm" onClick={() => increaseQty(item._id)}>
                  +
                </Button>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: SUMMARY */}
        <div className="border p-6 rounded-lg h-fit space-y-3 shadow-md bg-white">
          <h2 className="text-xl font-bold">Order Summary</h2>

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <Button className="w-full mt-4" onClick={() => navigate("/checkout")}>
            Proceed to Checkout →
          </Button>
        </div>
      </div>
    </Container>
  );
};

export default Cart;
