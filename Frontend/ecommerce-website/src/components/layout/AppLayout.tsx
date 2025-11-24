import { useAuthStore } from "@/store/authStore";
import { Navbar } from "./Navbar";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";

export const AppLayout = () => {
  const loadUser = useAuthStore((s) => s.loadUser);
  useEffect(() => {
    loadUser();
    useCartStore.getState().loadCart();
  }, []);
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
    </>
  );
};
