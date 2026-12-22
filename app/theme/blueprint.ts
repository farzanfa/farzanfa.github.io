import { defineTheme } from "@astryxdesign/core/theme";

/* Astryx tokens mapped onto the sheet in app/tokens.css. One mode: the sheet is the colour. */
export const colorModes = ["dark"];

export const blueprintTheme = defineTheme({
  name: "blueprint",
  tokens: {
    "--color-accent": "oklch(97% 0.012 240)",
    "--color-on-accent": "oklch(33% 0.105 256)",
    "--color-text-primary": "oklch(97% 0.012 240)",
    "--color-text-secondary": "oklch(90% 0.025 242)",
    "--color-text-accent": "oklch(97% 0.012 240)",
    "--color-icon-primary": "oklch(97% 0.012 240)",
    "--color-icon-secondary": "oklch(90% 0.025 242)",
    "--color-background-body": "oklch(35% 0.105 256)",
    "--color-background-surface": "oklch(35% 0.105 256)",
    "--color-background-card": "oklch(31% 0.10 257)",
    "--color-border": "oklch(93% 0.02 240 / 0.32)",
    "--color-border-emphasized": "oklch(93% 0.02 240 / 0.85)",
    "--font-family-body": '"IBM Plex Sans", ui-sans-serif, sans-serif',
    "--font-family-heading": '"Chakra Petch", ui-sans-serif, sans-serif',
    "--font-family-code": '"IBM Plex Mono", ui-monospace, monospace',
    "--font-size-base": "1rem",
    "--text-body-size": "1rem",
    "--radius-inner": "0px",
    "--radius-element": "0px",
    "--radius-container": "0px",
    "--radius-page": "0px",
    "--size-element-md": "44px",
    "--size-element-lg": "48px",
  },
  components: {
    button: {
      base: { fontWeight: "500", paddingInline: "24px" },
      "variant:secondary": {
        backgroundColor: "transparent",
        border: "1px solid oklch(93% 0.02 240 / 0.85)",
      },
    },
    "collapsible-trigger": { base: { paddingBlock: "24px" } },
    "collapsible-content": { base: { paddingBottom: "40px" } },
  },
});
