import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        crimson: ["var(--font-crimson)", "serif"],
      },
      colors: {
        bg: "var(--bg)",
        s1: "var(--s1)",
        s2: "var(--s2)",
        s3: "var(--s3)",
        bdr: "var(--bdr)",
        gold: "var(--gold)",
        gold2: "var(--gold2)",
        txt: "var(--txt)",
        muted: "var(--muted)",
      },
    },
  },
  plugins: [],
};
export default config;
