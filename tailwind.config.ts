import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sumaq: {
          dark: '#0F172A',   // Fondo oscuro footer
          primary: '#002060', // Azul Corporativo (Gunmetal)
          red: '#E31C3D',     // Rojo Hexagonal
          gray: '#94A3B8',    // Gris textos
        },
      },
    },
  },
  plugins: [],
};
export default config;