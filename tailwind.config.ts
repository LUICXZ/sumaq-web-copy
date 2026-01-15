import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial basada en el logo
        sumaqRed: {
          DEFAULT: '#FF2E4D', // Rojo vibrante del logo (aprox)
          dark: '#D91A36',    // Un poco más oscuro para hover
        },
        sumaqBlue: {
          DEFAULT: '#002060', // Azul marino profundo del banner
          dark: '#001540',    // Azul noche para el footer
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;