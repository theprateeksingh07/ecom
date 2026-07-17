import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { QuickViewDrawer } from "@/components/product/QuickViewDrawer";
import { StoreLayout } from "@/components/layout/StoreLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NOVAIRE / Studios | Premium Menswear",
    template: "%s | NOVAIRE",
  },
  description: "Architectural, intentional, and timeless minimal menswear. Created with organic materials and structured silhouettes.",
  openGraph: {
    title: "NOVAIRE / Studios | Premium Menswear",
    description: "Architectural, intentional, and timeless minimal menswear.",
    siteName: "NOVAIRE",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVAIRE / Studios | Premium Menswear",
    description: "Architectural, intentional, and timeless minimal menswear.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <ToastContainer />
        <CartDrawer />
        <QuickViewDrawer />
        <StoreLayout>{children}</StoreLayout>
      </body>
    </html>
  );
}
