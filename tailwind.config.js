/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // Mengaktifkan dark mode via class
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#1a202c",
          "bg-secondary": "#2d3748",
          text: "#e2e8f0",
          "text-secondary": "#a0aec0",
          border: "#4a5568",
        },
        waste: {
          organic: "hsl(140, 70%, 45%)", // Hijau
          inorganic: "hsl(210, 80%, 55%)", // Biru
          can: "hsl(45, 90%, 55%)", // Kuning
          danger: "hsl(0, 80%, 60%)", // Merah
        },
      },
    },
  },
  plugins: [],
};