/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070b12",
          900: "#0b111d",
          850: "#101827",
          800: "#111c2d"
        },
        cyan: {
          soft: "#67e8f9"
        }
      },
      boxShadow: {
        glow: "0 0 36px rgba(34, 211, 238, 0.16)",
        panel: "0 18px 70px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};
