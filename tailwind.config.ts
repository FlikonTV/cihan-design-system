import type { Config } from "tailwindcss";

/**
 * Cihan Digital Academy — Tailwind CSS Configuration
 * Drop this into any Tailwind project to get the full brand token set.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "hsl(258 90% 66%)",       // #7B52E0
          secondary: "hsl(190 100% 42%)",    // #00B8D4
          tertiary: "hsl(320 85% 70%)",      // #E87EC2
          quaternary: "hsl(45 100% 70%)",    // #FFD966
        },
        primary: {
          50:  "#F0EDFE",
          100: "#E0DBFD",
          200: "#C9BFFA",
          300: "#A18DF0",
          400: "#7B52E0",
          500: "#6A3FD4",
          600: "#5A30B5",
          700: "#4A2596",
          800: "#3D1F80",
          900: "#2E1660",
          DEFAULT: "#7B52E0",
          foreground: "hsl(210 40% 98%)",
        },
        secondary: {
          50:  "#E0F7FA",
          100: "#B2EBF2",
          200: "#80DEEA",
          300: "#4DD0E1",
          400: "#26C6DA",
          500: "#00B8D4",
          600: "#00A0B8",
          700: "#00838F",
          800: "#006064",
          900: "#004D40",
          DEFAULT: "#00B8D4",
        },
        accent: {
          DEFAULT: "hsl(190 100% 42%)",
          foreground: "hsl(0 0% 100%)",
        },
        background: "hsl(0 0% 100%)",
        foreground: "hsl(222.2 84% 4.9%)",
        muted: {
          DEFAULT: "hsl(210 40% 98%)",
          foreground: "hsl(215.4 16.3% 46.9%)",
        },
        border: "hsl(214.3 31.8% 91.4%)",
        input: "hsl(214.3 31.8% 91.4%)",
        ring: "hsl(258 90% 66%)",
        destructive: {
          DEFAULT: "hsl(0 84.2% 60.2%)",
          foreground: "hsl(210 40% 98%)",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #7B52E0, #00B8D4)",
        "gradient-secondary": "linear-gradient(135deg, #E87EC2, #7B52E0)",
        "gradient-tertiary": "linear-gradient(135deg, #FFD966, #E87EC2)",
        "gradient-mesh":
          "radial-gradient(at 40% 20%, #7B52E0 0px, transparent 50%), radial-gradient(at 80% 0%, #00B8D4 0px, transparent 50%), radial-gradient(at 40% 80%, #E87EC2 0px, transparent 50%)",
        "gradient-glass":
          "linear-gradient(135deg, rgba(255,255,255,.1), rgba(255,255,255,.05))",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        DEFAULT: "1rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0, 0, 0, 0.05)",
        elevated: "0 4px 16px rgba(0, 0, 0, 0.08)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.1)",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
      },
    },
  },
  plugins: [],
};

export default config;
