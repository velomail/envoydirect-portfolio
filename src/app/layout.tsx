import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e8f2ff",
};

const title = "Envoy Direct — Modern technology, made easier";
const description =
  "We build apps, browser extensions and AI-powered software that make technology simpler, starting with tech help for older adults.";

export const metadata: Metadata = {
  metadataBase: new URL("https://envoydirect.co"),
  title,
  description,
  icons: {
    icon: [
      { url: "/favicon.svg?v=envoy", type: "image/svg+xml" },
      { url: "/favicon.ico?v=envoy", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title,
    description,
    url: "https://envoydirect.co",
    siteName: "Envoy Direct",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Envoy Direct",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
