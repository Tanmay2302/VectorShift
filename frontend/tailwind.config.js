/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#0b0d10",
          soft: "#0f1117",
          muted: "#151822",
        },

        surface: {
          DEFAULT: "rgba(18, 20, 28, 0.85)",
          elevated: "rgba(24, 26, 36, 0.9)",
          border: "rgba(255, 255, 255, 0.08)",
        },

        accent: {
          DEFAULT: "#e5484d",
          soft: "#b63b40",
          glow: "rgba(229, 72, 77, 0.45)",
          faint: "rgba(229, 72, 77, 0.18)",
        },

        text: {
          primary: "#f4f4f5",
          secondary: "#a1a1aa",
          muted: "#71717a",
        },

        success: "#22c55e",
        warning: "#f59e0b",
        danger: "#ef4444",
      },

      boxShadow: {
        node: "0 12px 40px rgba(0, 0, 0, 0.6)",
        glow: "0 0 0 1px rgba(229,72,77,0.25), 0 0 30px rgba(229,72,77,0.35)",
        soft: "0 8px 24px rgba(0, 0, 0, 0.45)",
      },

      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
