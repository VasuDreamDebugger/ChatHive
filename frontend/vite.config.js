import react from "@vitejs/plugin-react";
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [react()],
};

//import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// export const defineConfig({
//   plugins: [tailwindcss(),react()],
// });

// import { defineConfig } from "vite";
