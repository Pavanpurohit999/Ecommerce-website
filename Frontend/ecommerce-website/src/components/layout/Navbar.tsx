import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export const Navbar = () => {
  const CartCount = useCartStore((state) => state.totalItems);

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <header>
      <div className="flex items-center justify-between h-16 max-w-7xl mx-auto px-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <MobileMenu />
          <Link to="/" className="text-xl font-bold">
            Shopify
          </Link>
        </div>

        {/* Center Links */}
        <nav className="hidden md:block">
          <NavLinks />
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-6">
          {/* Cart */}
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>

            {CartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {CartCount}
              </span>
            )}
          </Link>

          {/* Authentication */}
          {!user && (
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
          )}

          {user && (
            <div className="flex items-center space-x-3">
              {/* Avatar */}
              <Link to="/profile">
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user.avatar} alt={user.fullName} />
                  <AvatarFallback>
                    {user.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </Link>

              <span className="font-medium hidden md:block">
                Hello, {user.fullName.split(" ")[0]}
              </span>

              <Button variant="ghost" onClick={logout}>
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
