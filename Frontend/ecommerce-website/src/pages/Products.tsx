import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/product.api";
import { useSearchParams, Link } from "react-router-dom";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";

export default function Products() {
  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const addToCart = useCartStore((s) => s.addToCart);

  const products = data || [];

  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");

  const filteredProducts = categoryFilter
    ? products.filter((p) => p.productCategory === categoryFilter)
    : products;

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-8">
        {categoryFilter ? categoryFilter : "All Products"}
      </h1>

      {filteredProducts.length === 0 && (
        <p className="text-xl text-muted-foreground">
          No products found in this category.
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white flex flex-col"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 w-full object-cover rounded-md mb-3"
            />

            <h3 className="font-semibold line-clamp-1">{product.title}</h3>
            <p className="text-sm text-muted-foreground">
              {product.productCategory}
            </p>

            <p className="text-xl font-bold text-primary mt-2">
              ₹{product.price}
            </p>

            {/* Buttons */}
            <div className="mt-auto space-y-2 pt-3">
              <Link to={`/products/${product._id}`}>
                <Button variant="outline" className="w-full text-sm">
                  View Details
                </Button>
              </Link>

              <Button
                className="w-full text-sm"
                onClick={() => addToCart(product._id)}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
