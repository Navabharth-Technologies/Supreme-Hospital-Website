/** Design tokens sampled from the building: teal logo, terracotta bands,
 *  green pharmacy sign, navy tagline. Dark teal (#007F73) is the text/link colour.
 *  Bright teal / terracotta are for backgrounds, icons and decoration only. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Outfit Variable"', "Outfit", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        teal: { DEFAULT: "#007F73", deep: "#00463F", bright: "#19B8C9", mist: "#E6F2F0" },
        terra: { DEFAULT: "#C4663F", soft: "#F4E4DB" },
        emergency: { DEFAULT: "#A93E1C", dark: "#8C3216" },
        navy: { DEFAULT: "#16245A", deep: "#0F1A42" },
        leaf: "#2F9B4E",
        paper: "#FBF9F5",
        ink: "#17211F",
        muted: "#4B5A58",
        line: "#DDD8CC",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23,33,31,.05), 0 6px 20px -10px rgba(23,33,31,.18)",
        lift: "0 2px 4px rgba(23,33,31,.06), 0 18px 36px -18px rgba(23,33,31,.28)",
      },
      borderRadius: { DEFAULT: "6px", md: "8px", lg: "12px" },
      letterSpacing: { editorial: "-0.025em" },
    },
  },
  plugins: [],
};
