const token = (name) => `rgb(from var(--nb-${name}) r g b / <alpha-value>)`;

module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        inset: token("inset"),
        elevated: {
          DEFAULT: token("elevated"),
          2: token("elevated-2"),
        },
        line: {
          DEFAULT: token("line"),
          strong: token("line-strong"),
        },
        fg: {
          DEFAULT: token("fg"),
          soft: token("fg-soft"),
          muted: token("fg-muted"),
          subtle: token("fg-subtle"),
          faint: token("fg-faint"),
        },
        success: token("success"),
        info: token("info"),
        warning: token("warning"),
        help: token("help"),
        danger: token("danger"),
        pink: token("pink"),
        background: token("canvas"),
        foreground: token("fg"),
        card: { DEFAULT: token("surface"), foreground: token("fg") },
        border: token("line"),
        muted: { DEFAULT: token("inset"), foreground: token("fg-muted") },
        primary: {
          DEFAULT: token("primary"),
          hi: token("primary-hi"),
          fg: token("primary-fg"),
          foreground: token("primary-fg"),
        },
        overlay: token("overlay"),
      },
      fontFamily: {
        sans: ['"Inter"', '"Geist"', "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        mono: [
          '"JetBrains Mono"',
          '"Geist Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        sm: "var(--nb-radius-xs, 0.375rem)",
        DEFAULT: "var(--nb-radius-sm, 0.625rem)",
        md: "var(--nb-radius-md, 0.875rem)",
        lg: "var(--nb-radius-lg, 1rem)",
        xl: "var(--nb-radius-xl, 1.25rem)",
        "2xl": "var(--nb-radius-2xl, 1.5rem)",
        "3xl": "var(--nb-radius-3xl, 2rem)",
      },
      borderWidth: {
        DEFAULT: "var(--nb-border-width, 1px)",
      },
      boxShadow: {
        highlight: "inset 0 1px 0 0 rgb(255 255 255 / calc(0.05 * var(--nb-hl)))",
        "highlight-strong": "inset 0 1px 0 0 rgb(255 255 255 / calc(0.1 * var(--nb-hl)))",
        float:
          "inset 0 1px 0 0 rgb(255 255 255 / calc(0.06 * var(--nb-hl))), 0 0 0 1px rgb(0 0 0 / calc(var(--nb-shadow) * 0.5)), 0 24px 48px -16px rgb(0 0 0 / var(--nb-shadow))",
      },
      transitionTimingFunction: {
        glide: "cubic-bezier(0.65, 0, 0.35, 1)",
        smooth: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      keyframes: {
        "nb-fade-up": {
          from: { opacity: "0", transform: "translateY(6px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "nb-fade-down": {
          from: { opacity: "0", transform: "translateY(-6px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "nb-shimmer": {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "nb-fade-up 180ms cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-down": "nb-fade-down 180ms cubic-bezier(0.16, 1, 0.3, 1)",
        shimmer: "nb-shimmer 2.2s linear infinite",
      },
    },
  },
};
