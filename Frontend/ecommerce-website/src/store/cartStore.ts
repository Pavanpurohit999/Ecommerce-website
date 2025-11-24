import { create } from "zustand";
import * as cartApi from "@/services/cart.api";
import type { CartItem } from "@/types/CartItem";

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  loading: boolean;

  loadCart: () => Promise<void>;
  addToCart: (productId: string) => Promise<void>;
  increaseQty: (productId: string) => Promise<void>;
  decreaseQty: (productId: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => void;

  setCart: (cart: any) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  loading: false,

  /** DIRECTLY use backend response */
  setCart: (cart) =>
    set({
      items: cart.items,
      totalItems: cart.totalItems,
      totalPrice: cart.totalPrice,
    }),

  /** Load cart from backend */
  loadCart: async () => {
    set({ loading: true });
    try {
      const res = await cartApi.fetchCart();
      get().setCart(res.data.data);
    } catch {
      set({ items: [], totalItems: 0, totalPrice: 0 });
    } finally {
      set({ loading: false });
    }
  },

  /** Add product */
  addToCart: async (productId) => {
    const res = await cartApi.addToCart(productId);
    get().setCart(res.data.data);
  },

  /** Increase quantity */
  increaseQty: async (productId) => {
    const res = await cartApi.toggleCartQty(productId, "increment");
    get().setCart(res.data.data);
  },

  /** Decrease quantity */
  decreaseQty: async (productId) => {
    const res = await cartApi.toggleCartQty(productId, "decrement");
    get().setCart(res.data.data);
  },

  /** Remove item */
  removeFromCart: async (productId) => {
    const res = await cartApi.removeFromCart(productId);
    get().setCart(res.data.data);
  },

  /** Clear frontend cart */
  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
}));
