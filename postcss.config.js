import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const fillSource = () => ({
  postcssPlugin: "nitro-fill-source",
  Once(root) {
    const input = root.source?.input;
    if (!input?.file) return;
    root.walkDecls((decl) => {
      if (!decl.source?.input?.file) {
        decl.source = { ...decl.source, input };
      }
    });
  },
});
fillSource.postcss = true;

export default {
  plugins: [tailwindcss(), fillSource(), autoprefixer()],
};
