import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { transform } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const source = resolve(root, "src/styles/nitroui.css");

await mkdir(dist, { recursive: true });

const layer = await readFile(source, "utf8");
const input = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n${layer}`;
const result = await postcss([
  tailwindcss({ config: resolve(root, "tailwind.config.js") }),
  autoprefixer(),
]).process(input, { from: source });
const { code } = await transform(result.css, { loader: "css", minify: true });

await writeFile(resolve(dist, "styles.css"), code);
await copyFile(source, resolve(dist, "tailwind.css"));
await copyFile(resolve(root, "src/tailwind/preset.cjs"), resolve(dist, "tailwind-preset.cjs"));
await writeFile(
  resolve(dist, "tailwind-preset.mjs"),
  'import preset from "./tailwind-preset.cjs";\n\nexport default preset;\n',
);
await writeFile(
  resolve(dist, "tailwind-preset.d.ts"),
  'import type { Config } from "tailwindcss";\n\ndeclare const preset: Partial<Config>;\nexport default preset;\n',
);

console.log(`styles.css ${(code.length / 1024).toFixed(1)} kB`);
