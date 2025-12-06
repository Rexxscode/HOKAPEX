// tailwind.config.js
module.exports = {
  darkMode: 'class', // Ini penting untuk dark mode berbasis class
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tambahkan warna kustom jika perlu
      },
    },
  },
  plugins: [],
}