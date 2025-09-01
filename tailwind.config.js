/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f6ff",
          100: "#e8efff",
          200: "#d6e2ff",
          300: "#bfd2ff",
          400: "#9db9ff",
          500: "#7b9fff",
          600: "#5b80f7",
          700: "#4867d6",
          800: "#3b53aa",
          900: "#2f4288"
        }
      },
      boxShadow: {
        card: "0 10px 30px rgba(27, 31, 35, 0.06)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    },
  },
  plugins: [],
}
