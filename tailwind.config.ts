import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        "warm-white": "#FFFDF9",
        beige: "#F5E6D3",
        "soft-pink": "#F4C2C2",
        "pink-light": "#FDE8E8",
        "champagne-gold": "#C9A96E",
        "gold-light": "#D4B896",
        "gold-dark": "#A67C52",
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
        alexandria: ["Alexandria", "sans-serif"],
        tajawal: ["Tajawal", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-soft": "bounceSoft 2s ease-in-out infinite",
        "fade-in-up": "fadeInUp 1s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(201, 169, 110, 0.2)" },
          "100%": { boxShadow: "0 0 20px rgba(201, 169, 110, 0.4)" },
        },
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #C9A96E 0%, #D4B896 50%, #C9A96E 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
