import type { Metadata } from "next";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./theme/blueprint.css";
import "./sheet.css";
import { Providers } from "./sheet/providers";

export const metadata: Metadata = {
  title: "Farzan F A, Site Reliability Engineer",
  description:
    "I think, then I build. Site Reliability Engineer with 2+ years of DevOps experience across AWS, Kubernetes, and CI/CD.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        {/* Fonts loaded via <link> (not next/font/google) so the build doesn't need internet access */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap"
        />
      </head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
