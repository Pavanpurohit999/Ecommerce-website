import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <Container className="space-y-20 py-10">
      {/* --------------------------------------------------------- */}
      {/* 🔥 HERO SECTION */}
      {/* --------------------------------------------------------- */}
      <section className="relative rounded-2xl overflow-hidden shadow-xl">
        <img
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80&auto=format"
          alt="About Banner"
          className="w-full h-[350px] md:h-[450px] object-cover brightness-[0.65]"
        />

        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 text-white space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
            Redefining Online Shopping Excellence
          </h1>
          <p className="max-w-2xl text-white/90 text-lg md:text-xl drop-shadow">
            We deliver quality, reliability, and a seamless shopping experience
            so you can buy with confidence.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------- */}
      {/* ⭐ ABOUT STORY SECTION */}
      {/* --------------------------------------------------------- */}
      <section className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded with the vision to bridge the gap between customers and
            modern online shopping, we bring you a curated collection of
            products ranging from electronics and fashion to lifestyle
            essentials. Our mission is simple — make shopping effortless,
            affordable, and enjoyable.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We believe in excellence, trust, and innovation. Every product you
            see on our platform is hand-picked, quality-checked, and delivered
            with care so you get only the best.
          </p>

          <Link to="/products">
            <Button className="mt-2 text-lg px-6 py-2">
              Explore Products →
            </Button>
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Our Story"
          className="rounded-xl shadow-lg object-cover"
        />
      </section>

      {/* --------------------------------------------------------- */}
      {/* 🔥 STATS SECTION */}
      {/* --------------------------------------------------------- */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { number: "25K+", label: "Happy Customers" },
          { number: "10K+", label: "Orders Delivered" },
          { number: "1.5K+", label: "Products Available" },
          { number: "50+", label: "Trusted Sellers" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-3xl font-bold text-primary">{stat.number}</h3>
            <p className="text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* --------------------------------------------------------- */}
      {/* 🎯 MISSION + VISION */}
      {/* --------------------------------------------------------- */}
      <section className="grid md:grid-cols-2 gap-10">
        <div className="bg-primary/5 rounded-xl p-8 shadow hover:shadow-md transition">
          <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
          <p className="text-muted-foreground leading-relaxed">
            To empower customers with reliable products and a frictionless
            shopping experience, backed by world-class service and unbeatable
            value.
          </p>
        </div>

        <div className="bg-primary/5 rounded-xl p-8 shadow hover:shadow-md transition">
          <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
          <p className="text-muted-foreground leading-relaxed">
            To become the most trusted online shopping platform, transforming
            how people discover, shop, and experience products every day.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------- */}
      {/* ⭐ CTA SECTION */}
      {/* --------------------------------------------------------- */}
      <section className="bg-primary text-white rounded-2xl shadow-xl p-12 text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Experience Better Shopping?
        </h2>
        <p className="text-white/90 max-w-2xl mx-auto">
          Browse thousands of premium products from our trusted sellers.
        </p>
        <Link to="/products">
          <Button className="bg-white text-black hover:bg-gray-200 text-lg px-6 py-2">
            Start Shopping →
          </Button>
        </Link>
      </section>
    </Container>
  );
}
