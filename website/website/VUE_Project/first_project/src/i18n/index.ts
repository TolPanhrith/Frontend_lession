import { createI18n } from "vue-i18n";

const messages = {
  en: {
    navigation: {
      home: "Home",
      products: "Products",
      wishlist: "Wishlist",
      cart: "Cart",
      profile: "Profile",
      admin: "Admin",
      login: "Login",
    },
    hero: {
      title: "Luxury shopping for modern brands",
      subtitle:
        "Experience premium commerce with curated collections and fast checkout.",
      shopNow: "Shop Now",
    },
  },
};

export const i18n = createI18n({
  legacy: false,
  locale: "en",
  fallbackLocale: "en",
  messages,
});
