import { type Product } from "@/types/Product";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const cartItems = useCartStore((state) => state.items);

  const cartItem = cartItems.find((item) => item._id === product._id);

  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    await addToCart(product._id);
    setLoading(false);
  };

  const handleInc = async () => {
    setLoading(true);
    await increaseQty(product._id);
    setLoading(false);
  };

  const handleDec = async () => {
    setLoading(true);
    await decreaseQty(product._id);
    setLoading(false);
  };
  return (
    <Card className="overflow-hidden">
      <div className="aspect-square bg-muted">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>

      <CardContent>
        <h3 className="font-semibold mt-4">{product.title}</h3>
        <p className="text-xs text-muted-foreground mt-1">
          {product.productCategory}
        </p>
        <p className="text-primary font-medium mt-1">₹{product.price}</p>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Link to={`/products/${product._id}`}>
          <Button variant={"outline"}>View</Button>
        </Link>

        {!cartItem ? (
          <Button disabled={loading} onClick={handleAdd}>
            {loading ? "Adding..." : "Add to Cart"}
          </Button>
        ) : (
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="outline"
              disabled={loading}
              onClick={handleDec}
            >
              -
            </Button>
            <span className="font-medium">{cartItem.cartQuantity}</span>
            <Button
              size="sm"
              variant="outline"
              disabled={loading}
              onClick={handleInc}
            >
              +
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};
