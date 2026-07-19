import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const DESCRIPTION =
  "Belacel Islem (Sloom) — 2nd-year student at ESI Algiers building agentic AI systems and full-stack products. One continuous 3D journey through the work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Belacel Islem — Portfolio",
  description: DESCRIPTION,
  openGraph: {
    title: "Belacel Islem — Portfolio",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Belacel Islem — Portfolio",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Belacel Islem — Portfolio",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport = {
  themeColor: "#07080c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
