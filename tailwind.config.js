import preset from "./src/tailwind/preset.cjs";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: ["./src/**/*.{ts,tsx}"],
};
