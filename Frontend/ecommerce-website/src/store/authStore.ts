import { create } from "zustand";
import type { AuthUser } from "@/services/auth.api";
import * as authApi from "@/services/auth.api";
import { useCartStore } from "./cartStore";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  loadUser: () => Promise<void>;

  register: (data: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    avatar: File;
    coverImage?: File | undefined;
  }) => Promise<void>;

  login: (payload: {
    email?: string;
    username?: string;
    password: string;
  }) => Promise<void>;

  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  loadUser: async () => {
    set({ loading: true });
    try {
      const user = await authApi.fetchCurrentUser();
      set({ user, isAuthenticated: !!user });
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ loading: false });
    }
  },

  login: async ({ email, username, password }) => {
    set({ loading: true });

    try {
      await authApi.LoginUser({ email, username, password });
      const user = await authApi.fetchCurrentUser();
      set({ user, isAuthenticated: true });
      await useCartStore.getState().loadCart();
    } catch (error) {
      set({ user: null, isAuthenticated: false });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  register: async ({
    fullName,
    username,
    email,
    password,
    avatar,
    coverImage,
  }) => {
    set({ loading: true });

    try {
      const form = new FormData();
      form.append("fullName", fullName);
      form.append("username", username);
      form.append("email", email);
      form.append("password", password);
      if (avatar instanceof File) {
        form.append("avatar", avatar);
      } else {
        console.error("Avatar is REQUIRED and must be a File");
        return;
      }
      if (coverImage) {
        form.append("coverImage", coverImage);
      }

      await authApi.registerUser(form);

      await authApi.LoginUser({ email, username, password });

      const user = await authApi.fetchCurrentUser();
      set({ user, isAuthenticated: !!user });
    } catch (error) {
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    await authApi.LogoutUser();
    set({ user: null, isAuthenticated: false });
  },
}));
