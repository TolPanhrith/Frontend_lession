// src/stores/ProductStore.js
import { defineStore } from "pinia";
import axios from "axios";

export const useProductStore = defineStore("products", {
  state: () => ({
    men_clothe: [],
    women_clothe: [],
    electronic: [],
    jewelery: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchAPIHomeview() {
      this.loading = true;
      this.error = null;

      try {
        const { data } = await axios.get("https://fakestoreapi.com/products");

        this.men_clothe = data.filter((item) => item.category === "men's clothing");
        this.women_clothe = data.filter((item) => item.category === "women's clothing");
        this.electronic = data.filter((item) => item.category === "electronics");
        this.jewelery = data.filter((item) => item.category === "jewelery");

      } catch (error) {
        console.error("API Error:", error);
        this.error = "Failed to load products. Please try again.";
      } finally {
        this.loading = false;
      }
    },
  },
});