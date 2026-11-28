import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const title = "Caleb Omoijuanfo | Product Engineer";
const description =
  "Caleb Omoijuanfo is a product engineer with 7+ years of turning messy problems into web and mobile products people use, mostly in fintech.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "product engineer",
    "fintech",
    "MVP",
    "web and mobile products",
    "Caleb Omoijuanfo",
  ],
  authors: [{ name: "Caleb Omoijuanfo" }],
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${interTight.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
