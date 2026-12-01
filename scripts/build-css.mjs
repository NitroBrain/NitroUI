import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { transform } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const source = resolve(root, "src/styles/nitroui.css");

async function bundleImports(filePath) {
  const dir = dirname(filePath);
  const content = await readFile(filePath, "utf8");
  const lines = content.split("\n");
  const out = [];
  for (const line of lines) {
    const match = line.match(/^\s*@import\s+["'](\.[^"']+)["']\s*;\s*$/);
    if (match) {
      out.push(await bundleImports(resolve(dir, match[1])));
    } else {
      out.push(line);
    }
  }
  return out.join("\n");
}

await mkdir(dist, { recursive: true });

const layer = await bundleImports(source);
const input = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n${layer}`;
const result = await postcss([
  tailwindcss({ config: resolve(root, "tailwind.config.js") }),
  autoprefixer(),
]).process(input, { from: source });
const { code } = await transform(result.css, { loader: "css", minify: true });

await writeFile(resolve(dist, "styles.css"), code);
await writeFile(resolve(dist, "tailwind.css"), layer);
await cp(resolve(root, "src/styles/themes"), resolve(dist, "themes"), { recursive: true });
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
