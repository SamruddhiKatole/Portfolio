import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05070D",
        panel: "#0B1018",
        cyan: "#5EE9F5",
        amber: "#FFB347",
        ember: "#FF8A3D",
        violet: "#8B6CFF",
        ink: "#EAF2FB",
        mute: "#7E8CA0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(94,233,245,0.45)",
        "glow-lg": "0 0 60px -8px rgba(94,233,245,0.55)",
        ember: "0 0 40px -8px rgba(255,138,61,0.45)",
        violet: "0 0 40px -8px rgba(139,108,255,0.45)",
      },
      backgroundImage: {
        "grid-cyan":
          "linear-gradient(rgba(94,233,245,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(94,233,245,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-sm": "40px 40px",
        "grid-md": "60px 60px",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "scan-h": {
          "0%": { left: "-4px" },
          "100%": { left: "100%" },
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.82" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.75", filter: "brightness(1.5)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "spin-rev": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
        "data-flow": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(120%)", opacity: "0" },
        },
        "border-glow": {
          "0%,100%": { borderColor: "rgba(94,233,245,0.3)" },
          "50%": { borderColor: "rgba(94,233,245,0.8)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-left": {
          "0%": { transform: "translateX(16px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "count-up": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        radar: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "glitch-1": {
          "0%,100%": { clipPath: "inset(0 0 90% 0)", transform: "translate(-4px, -1px)" },
          "20%": { clipPath: "inset(40% 0 40% 0)", transform: "translate(4px, 1px)" },
          "40%": { clipPath: "inset(70% 0 10% 0)", transform: "translate(-2px, 0px)" },
          "60%": { clipPath: "inset(10% 0 70% 0)", transform: "translate(2px, -1px)" },
          "80%": { clipPath: "inset(50% 0 30% 0)", transform: "translate(-3px, 1px)" },
        },
        "glitch-2": {
          "0%,100%": { clipPath: "inset(80% 0 0 0)", transform: "translate(4px, 1px)" },
          "20%": { clipPath: "inset(20% 0 60% 0)", transform: "translate(-4px, -1px)" },
          "40%": { clipPath: "inset(60% 0 20% 0)", transform: "translate(3px, 0px)" },
          "60%": { clipPath: "inset(0 0 80% 0)", transform: "translate(-2px, 1px)" },
          "80%": { clipPath: "inset(30% 0 50% 0)", transform: "translate(4px, -1px)" },
        },
        "unlock": {
          "0%": { transform: "scale(0.85) rotateX(-20deg)", opacity: "0" },
          "60%": { transform: "scale(1.04) rotateX(3deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotateX(0deg)", opacity: "1" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        scan: "scan 6s linear infinite",
        "scan-h": "scan-h 3s ease-in-out infinite",
        flicker: "flicker 3s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "spin-slow": "spin-slow 12s linear infinite",
        "spin-rev": "spin-rev 18s linear infinite",
        "data-flow": "data-flow 4s ease-in-out infinite",
        "border-glow": "border-glow 3s ease-in-out infinite",
        "slide-up": "slide-up 0.5s ease-out forwards",
        "slide-left": "slide-left 0.5s ease-out forwards",
        radar: "radar 4s linear infinite",
        blink: "blink 1.2s step-end infinite",
        unlock: "unlock 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
