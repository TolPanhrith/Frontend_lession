import { defineStore } from "pinia";
import api from "@/servers/api.js";

export const useProductStore = defineStore("products", {
    state: () => ({
        men_clothes: [],
        women_clothes: [],
        electronics: [],
        jewelry: [],
        loading: false,
        error: null,
    }),

    actions: {
        async fetchAPIHomeview() {
            this.loading = true;
            this.error = null;

            try {
                const [
                    men_clothes,
                    women_clothes,
                    electronics,
                    jewelry,
                ] = await Promise.all([
                    api.get("/products/category/men's clothing"),
                    api.get("/products/category/women's clothing"),
                    api.get("/products/category/electronics"),
                    api.get("/products/category/jewelery"),
                ]);

                this.men_clothes = men_clothes.data;
                this.women_clothes = women_clothes.data;
                this.electronics = electronics.data;
                this.jewelry = jewelry.data;
            } catch (error) {
                this.error = error.message;
            } finally {
                this.loading = false;
            }
        },
    },
});
