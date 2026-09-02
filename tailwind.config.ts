import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        // Flutuação vertical do Cléo: 0% embaixo (+10px), 100% em cima (-10px).
        float: {
          "0%": { transform: "translateY(10px)" },
          "100%": { transform: "translateY(-10px)" },
        },
        // Inclinação sutil do corpo.
        tilt: {
          "0%": { transform: "rotate(-2deg)" },
          "100%": { transform: "rotate(2deg)" },
        },
        // Glow de contato no chão. Casado com `float`: quando o Cléo está
        // embaixo (0%) a elipse está cheia; quando sobe (100%) ela encolhe
        // e perde opacidade — contra-fase.
        glowPulse: {
          "0%": { transform: "scaleX(1)", opacity: "0.55" },
          "100%": { transform: "scaleX(0.8)", opacity: "0.3" },
        },
      },
      animation: {
        // Durações propositalmente não-múltiplas (6s x 7s): os ciclos nunca
        // sincronizam, então o movimento não parece mecânico.
        float: "float 6s ease-in-out infinite alternate",
        tilt: "tilt 7s ease-in-out infinite alternate",
        // Mesma duração da flutuação (6s) para travar o glow em contra-fase.
        "glow-pulse": "glowPulse 6s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
