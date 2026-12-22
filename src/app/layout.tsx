import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e8f2ff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://envoydirect.co"),
  title: "Envoy Direct — Modern technology, made easier",
  description:
    "We build apps, browser extensions and AI-powered software that make technology simpler, starting with tech help for older adults.",
  icons: {
    icon: "/favicon.svg",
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
