import type { Metadata } from "next";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./theme/graphite.css";
import "./site.css";
import { Providers } from "./site/providers";
import { site } from "@/lib/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile", url: "/", siteName: site.name, title: site.title, description: site.description, locale: "en_IN",
    firstName: "Farzan", lastName: "F A", username: "farzanfa",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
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
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap"
        />
      </head>
      <body id="home"><Providers>{children}</Providers></body>
    </html>
  );
}
