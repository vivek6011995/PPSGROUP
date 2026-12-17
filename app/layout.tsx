import type { Metadata } from "next";
import SiteFooter from "./components/footer/SiteFooter";
import SiteHeader from "./components/header/SiteHeader";
import LegacyAssets from "./components/LegacyAssets";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://ppsgroupofrealty.com"),
  icons: {
    icon: [
      { url: "/assets/img/favicon.ico", type: "image/x-icon" },
      {
        url: "/assets/img/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      { url: "/assets/img/favicon.png", type: "image/png" },
    ],
  },
  title: {
    default: "PPS Group of Realty | Trusted Real Estate in Noida",
    template: "%s | PPS Group of Realty",
  },
  description:
    "PPS Group of Realty offers verified apartments, villas, residential properties and plots in Noida with transparent, customer-focused real estate guidance.",
  openGraph: {
    siteName: "PPS Group of Realty",
    title: "PPS Group of Realty | Trusted Real Estate in Noida",
    description:
      "Verified apartments, villas, residential properties and plots with transparent real estate guidance.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PPS Group of Realty | Trusted Real Estate in Noida",
    description:
      "Verified apartments, villas, residential properties and plots with transparent real estate guidance.",
    images: [
      `${process.env.SITE_URL || "https://ppsgroupofrealty.com"}/opengraph-image`,
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className="no-js" lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/css/style.css"/>
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <LegacyAssets />
      </body>
    </html>
  );
}
