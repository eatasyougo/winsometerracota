import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Winsome · Terracotta jewellery",
    template: "%s · Winsome",
  },
  description:
    "Handmade terracotta jewellery by Renuka, from a studio in Bengaluru. Necklace sets, jhumkas, and custom colours.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <CartProvider>
          <a className="skip" href="#content">
            Skip to content
          </a>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
