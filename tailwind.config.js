/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        halo: {
          mint: "#6EE7B7",
          blue: "#3B82F6",
          violet: "#9333EA",
        },
      },
      backgroundImage: ({ theme }) => ({
        "halo-ring": `conic-gradient(${theme("colors.halo.mint")}, ${theme("colors.halo.blue")}, ${theme("colors.halo.violet")}, ${theme("colors.halo.mint")})`,
      }),
      keyframes: {
        "halo-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "halo-glow": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
      },
      animation: {
        "halo-spin": "halo-spin 6s linear infinite",
        "halo-glow": "halo-glow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
