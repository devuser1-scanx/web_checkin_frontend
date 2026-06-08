/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        scanx: {
          dark: "#2d2d2d",
          black: "#1a1a1a",
          cream: "#f5f1e8",
          gold: "#8b6f47",
          goldDark: "#6f5636",
          muted: "#999999",
          border: "#dddddd",
          danger: "#c33",
          dangerBg: "#ffeeee",
          success: "#2f7d32",
          successBg: "#eeffee",
          blue: "#2563eb",
          blueBg: "#eff6ff",
        },
      },
      boxShadow: {
        scanxCard: "0 20px 60px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};