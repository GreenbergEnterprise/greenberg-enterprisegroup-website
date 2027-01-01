import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import "./v2.css";

const pageTitle = `${content.brand.name} | Portfolio & Company History`;

export const metadata: Metadata = {
  title: pageTitle,
  description: content.hero.lede,
  openGraph: {
    title: pageTitle,
    description: content.hero.lede,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf8",
};

export default function V2RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
