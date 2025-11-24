import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getProductById } from "@/services/product.api";
import { ProductDetailSkeleton } from "@/components/products/ProductDetailSkeleton";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";
import { useCartStore } from "@/store/cartStore";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id!),
  });

  const addToCart = useCartStore((s) => s.addToCart);
  const increaseQty = useCartStore((s) => s.increaseQty);
  const decreaseQty = useCartStore((s) => s.decreaseQty);
  const items = useCartStore((s) => s.items);

  // check if product is already in cart
  const cartItem = items.find((i) => i._id === id);

  if (isLoading) {
    return (
      <Container className="py-10">
        <ProductDetailSkeleton />
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-10">
        <p className="text-red-500">Product not found.</p>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* IMAGE */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-cover rounded-md"
          />
        </div>

        {/* DETAILS */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-muted-foreground">{product.productCategory}</p>

          <p className="text-2xl font-semibold text-primary">
            ₹{product.price}
          </p>

          <p className="text-muted-foreground">{product.description}</p>

          {/* ACTIONS */}
          <div className="space-y-4 mt-6">
            {/* If item already in cart → show quantity UI */}
            {cartItem ? (
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => decreaseQty(product._id)}
                >
                  -
                </Button>

                <span className="text-lg font-semibold">
                  {cartItem.cartQuantity}
                </span>

                <Button
                  variant="outline"
                  onClick={() => increaseQty(product._id)}
                >
                  +
                </Button>
              </div>
            ) : (
              <Button size="lg" onClick={() => addToCart(product._id)}>
                Add to Cart
              </Button>
            )}

            {/* BUY NOW — Direct checkout */}
            <Button
              size="lg"
              className="w-full bg-orange-600 hover:bg-orange-700"
              onClick={() => {
                if (!cartItem) addToCart(product._id);
                navigate("/checkout");
              }}
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
