import { defineTheme } from "@astryxdesign/core/theme";

/* Astryx tokens mapped onto app/tokens.css. */
export const colorModes = ["dark"];

export const graphiteTheme = defineTheme({
  name: "graphite",
  tokens: {
    "--color-accent": "oklch(71% 0.16 252)",
    "--color-on-accent": "oklch(100% 0 0)",
    "--color-text-primary": "oklch(97% 0.002 270)",
    "--color-text-secondary": "oklch(80% 0.004 270)",
    "--color-text-accent": "oklch(71% 0.16 252)",
    "--color-icon-primary": "oklch(97% 0.002 270)",
    "--color-icon-secondary": "oklch(80% 0.004 270)",
    "--color-background-body": "oklch(13% 0.003 270)",
    "--color-background-surface": "oklch(21% 0.004 270)",
    "--color-background-card": "oklch(21% 0.004 270)",
    "--color-border": "oklch(97% 0.002 270 / 0.1)",
    "--color-border-emphasized": "oklch(97% 0.002 270 / 0.24)",
    "--font-family-body": '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Geist", ui-sans-serif, system-ui, sans-serif',
    "--font-family-heading": '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Geist", ui-sans-serif, system-ui, sans-serif',
    "--font-family-code": '"Geist Mono", ui-monospace, monospace',
    "--font-size-base": "1rem",
    "--text-body-size": "1rem",
    "--radius-inner": "4px",
    "--radius-element": "999px",
    "--radius-container": "28px",
    "--radius-page": "28px",
    "--size-element-md": "44px",
    "--size-element-lg": "48px",
  },
  components: {
    button: {
      base: { fontWeight: "500", paddingInline: "22px" },
      "variant:primary": { backgroundColor: "oklch(56% 0.2 256)" },
      "variant:secondary": {
        backgroundColor: "oklch(97% 0.002 270 / 0.1)",
        border: "1px solid oklch(97% 0.002 270 / 0.14)",
      },
    },
  },
});
