import { defineTheme } from "@astryxdesign/core/theme";

/* Astryx tokens mapped onto app/tokens.css. */
export const colorModes = ["dark"];

export const graphiteTheme = defineTheme({
  name: "graphite",
  tokens: {
    "--color-accent": "oklch(77% 0.16 58)",
    "--color-on-accent": "oklch(18% 0.02 58)",
    "--color-text-primary": "oklch(96% 0.004 70)",
    "--color-text-secondary": "oklch(78% 0.008 70)",
    "--color-text-accent": "oklch(77% 0.16 58)",
    "--color-icon-primary": "oklch(96% 0.004 70)",
    "--color-icon-secondary": "oklch(78% 0.008 70)",
    "--color-background-body": "oklch(15% 0.004 70)",
    "--color-background-surface": "oklch(19% 0.005 70)",
    "--color-background-card": "oklch(19% 0.005 70)",
    "--color-border": "oklch(96% 0.004 70 / 0.1)",
    "--color-border-emphasized": "oklch(96% 0.004 70 / 0.24)",
    "--font-family-body": '"Geist", ui-sans-serif, system-ui, sans-serif',
    "--font-family-heading": '"Geist", ui-sans-serif, system-ui, sans-serif',
    "--font-family-code": '"Geist Mono", ui-monospace, monospace',
    "--font-size-base": "1rem",
    "--text-body-size": "1rem",
    "--radius-inner": "8px",
    "--radius-element": "999px",
    "--radius-container": "24px",
    "--radius-page": "24px",
    "--size-element-md": "44px",
    "--size-element-lg": "52px",
  },
  components: {
    button: {
      base: { fontWeight: "500", paddingInline: "24px" },
      "variant:secondary": {
        backgroundColor: "transparent",
        border: "1px solid oklch(96% 0.004 70 / 0.24)",
      },
    },
  },
});
