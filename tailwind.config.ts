/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5",   // cor de fundo clara (pode ser ajustada conforme o design)
        foreground: "#111827",   // cor de texto principal escura
      },
    },
  },
  plugins: [],
}