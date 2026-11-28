import { defineStore } from "pinia";
import type { Product } from "@/types";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as Array<Product & { quantity: number }>,
  }),
  getters: {
    totalItems: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalAmount: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },
  actions: {
    addItem(product: Product) {
      const existing = this.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        this.items.push({ ...product, quantity: 1 });
      }
    },
    removeItem(productId: string) {
      this.items = this.items.filter((item) => item.id !== productId);
    },
    updateQuantity(productId: string, quantity: number) {
      const item = this.items.find((entry) => entry.id === productId);
      if (item) item.quantity = Math.max(1, quantity);
    },
  },
});
