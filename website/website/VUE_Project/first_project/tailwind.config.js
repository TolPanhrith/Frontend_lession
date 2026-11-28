import forms from "@tailwindcss/forms";

import forms from "@tailwindcss/forms";

export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#0d1221",
        panel: "#111827",
      },
      boxShadow: {
        glow: "0 18px 80px rgba(99, 102, 241, 0.16)",
      },
    },
  },
  plugins: [forms],
};
