import { defineStore } from "pinia";
import api from "@/servers/API";

export const useProductstore = defineStore('products', {
  state: () => ({
    men_clothes: [],
    women_clothes: [],
    electronics: [],
    jewelery: [],
    products: [],
    product:null,
    loading: false,
  }),

  actions: {
    // fetch api in home view
    async fetchAPIHomeView() {
      try {
        this.loading = true;

        const [men_clothes, women_clothes, electronics, jewelery] =
          await Promise.all([
            api.get("/products/category/men's clothing"),
            api.get("/products/category/women's clothing"),
            api.get("/products/category/electronics"),
            api.get("/products/category/jewelery"),
          ]);

        this.men_clothes = men_clothes.data;
        this.women_clothes = women_clothes.data;
        this.electronics = electronics.data;
        this.jewelery = jewelery.data;
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    // Fetch api in products view
    async fetchProductAPI() {
      try {
        const response = await api.get("/products/");

        this.products = response.data;
      } catch (error) {
        console.log(error);
      }
    },
    // Fetch ProductsDetial by id
    async FetchAPIProductsDetail(id){
      try{
          const response= await api.get(`/products/${id}`);
          this.product=response.data
      }catch(error){
        console.log(error);
      }
    }
  },
});
