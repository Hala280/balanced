import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const display = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Balanced, considered basics made in Egypt",
    template: "%s | Balanced",
  },
  description:
    "Tops, jeans and dresses cut on one block and made in Egypt. Built to be worn together, season after season.",
  openGraph: {
    title: "Balanced",
    description: "Considered basics, cut and sewn in Egypt.",
    locale: "en_EG",
    type: "website",
  },
};

/* One light scheme for everyone, so the browser chrome matches --paper
   even when the visitor's OS is set to dark. */
export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="grain min-h-[100dvh] antialiased">
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
