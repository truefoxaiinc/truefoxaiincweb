import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { GlobalEntityGraph } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import GoogleAnalytics from "@/components/GoogleAnalytics";

import { homeTitle, homeDescription, publicRobots } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: "%s | Truefox AI" },
  description: homeDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Artificial intelligence",
  icons: { icon: "/images/truefox-logo.webp", apple: "/images/truefox-logo.webp" },
  manifest: "/manifest.webmanifest",
  robots: publicRobots()
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <GoogleAnalytics />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <GlobalEntityGraph />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
