import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/product.api";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { HeroCarousel } from "@/components/Home/Herocarousel";

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const products = data || [];

  return (
    <Container className="pt-6 space-y-14">
      <HeroCarousel />

      {/* ---------------------------------------------------------------- */}
      {/* ⭐ FEATURED CATEGORIES — MODERN GRID WITH IMAGES */}
      {/* ---------------------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            {
              name: "Mobiles",
              img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
            },
            {
              name: "Electronics",
              img: "https://images.unsplash.com/photo-1529338296731-c4280a44fc48?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              name: "Fashion",
              img: "https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              name: "Furniture",
              img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&q=80",
            },
            {
              name: "Books",
              img: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500&q=80",
            },
          ].map((cat) => (
            <Link
              to={`/products?category=${cat.name}`}
              key={cat.name}
              className="rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer group"
            >
              <img
                src={cat.img}
                className="h-32 w-full object-cover group-hover:scale-105 transition duration-300"
              />
              <p className="text-center p-3 font-semibold">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 🛍️ LATEST PRODUCTS — AMAZON-LIKE CARDS */}
      {/* ---------------------------------------------------------------- */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Latest Products</h2>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                to={`/products/${product._id}`}
                key={product._id}
                className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 w-full object-cover rounded-lg mb-3"
                />

                <h3 className="font-semibold line-clamp-1">{product.title}</h3>

                <p className="text-muted-foreground text-sm">
                  {product.productCategory}
                </p>

                <p className="text-xl font-bold text-primary mt-2">
                  ₹{product.price}
                </p>

                <Button variant="outline" className="w-full mt-3 text-sm">
                  View Details
                </Button>
              </Link>
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}
