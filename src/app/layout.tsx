import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Antigravity | Luxury E-Commerce & Haute Couture Atelier",
  description: "Step into the elite world of Antigravity. Conceived in Paris, hand-finished for the modern avant-garde. Explore ready-to-wear, couture, and cosmic craftsmanship.",
  keywords: ["Antigravity", "Luxury fashion", "Haute couture", "Bespoke tailoring", "Parisian Atelier", "Fine jewelry"],
  openGraph: {
    title: "Antigravity | Luxury E-Commerce & Haute Couture Atelier",
    description: "Discover bespoke garments and curated high-fashion collections crafted with cosmic elegance.",
    type: "website",
    locale: "en_US",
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
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-luxury-midnight text-luxury-cream">
        <CartProvider>
          <Header />
          <main className="flex-grow pt-28 pb-12 w-full">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
