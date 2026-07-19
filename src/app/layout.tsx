import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClientProviders } from "@/components/layout/ClientProviders";
import { StoreLayout } from "@/components/layout/StoreLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://novaire-studios.com"),
  title: {
    default: "NOVAIRE / Studios | Luxury Architectural Menswear",
    template: "%s | NOVAIRE Atelier",
  },
  description: "Architectural, intentional, and timeless minimal menswear. Handcrafted with organic materials, heavyweight cottons, and precise tailoring.",
  keywords: ["luxury menswear", "minimalist fashion", "architectural clothing", "organic cotton hoodie", "tailored trousers", "NOVAIRE"],
  authors: [{ name: "NOVAIRE Atelier" }],
  creator: "NOVAIRE Atelier",
  publisher: "NOVAIRE Atelier",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "NOVAIRE / Studios | Luxury Architectural Menswear",
    description: "Architectural, intentional, and timeless minimal menswear.",
    url: "https://novaire-studios.com",
    siteName: "NOVAIRE Atelier",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "NOVAIRE Atelier Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVAIRE / Studios | Luxury Architectural Menswear",
    description: "Architectural, intentional, and timeless minimal menswear.",
    images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200"],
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-full flex flex-col relative bg-bg-primary font-sans text-text-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2.5 focus:bg-text-primary focus:text-bg-primary focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest focus:shadow-2xl"
        >
          Skip to main content
        </a>

        <ClientProviders>
          <StoreLayout>
            <main id="main-content" className="flex-grow">
              {children}
            </main>
          </StoreLayout>
        </ClientProviders>
      </body>
    </html>
  );
}
