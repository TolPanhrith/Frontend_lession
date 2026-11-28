import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: JSON.parse(localStorage.getItem("cart")) || [],
    orders: JSON.parse(localStorage.getItem("orders")) || [],
  }),

  getters: {
  totalItem: (state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),

  totalPrice: (state) =>
    state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ),
},

  actions: {
    saveCart() {
      localStorage.setItem("cart", JSON.stringify(this.items));
    },

    addToCart(product) {
      const item = this.items.find((i) => i.id === product.id);

      if (item) {
        item.quantity++;
      } else {
        this.items.push({
          ...product,
          quantity: 1,
        });
      }

      this.saveCart();
    },

    incrementItem(id) {
      const item = this.items.find((i) => i.id === id);
      if (item) item.quantity++;
      this.saveCart();
    },

    decrementItem(id) {
      const item = this.items.find((i) => i.id === id);
      if (item && item.quantity > 1) item.quantity--;
      this.saveCart();
    },

    removeItem(id) {
      this.items = this.items.filter((i) => i.id !== id);
      this.saveCart();
    },

    clearCart() {
      this.items = [];
      this.saveCart();
    },

    // 🧾 checkout + order history
    checkout() {
      if (this.items.length === 0) return false;

      this.orders.push({
        id: Date.now(),
        items: [...this.items],
        total: this.totalPrice,
        date: new Date().toLocaleString(),
      });

      this.clearCart();
      localStorage.setItem("orders", JSON.stringify(this.orders));

      return true;
    },
  },
});

