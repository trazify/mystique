import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MagneticCursor from "@/components/MagneticCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "MystiQ Skin Clinic | Premier Laser & Aesthetic Center in Vadodara",
    template: "%s | MystiQ Skin Clinic",
  },
  description:
    "MystiQ Skin Clinic is Vadodara's premier laser and aesthetic center offering advanced skin, hair, and aesthetic treatments. Expert dermatologist, FDA-approved technology, and personalized care.",
  keywords: [
    "skin clinic vadodara",
    "dermatologist vadodara",
    "laser treatment vadodara",
    "aesthetic center vadodara",
    "skin care",
    "hair restoration",
    "anti-aging",
    "MystiQ",
  ],
  openGraph: {
    title: "MystiQ Skin Clinic | Premier Laser & Aesthetic Center in Vadodara",
    description:
      "Advanced Skin, Hair & Aesthetic Treatments in Vadodara. Expert dermatologist, FDA-approved technology.",
    type: "website",
    locale: "en_IN",
    siteName: "MystiQ Skin Clinic",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-inter antialiased bg-ivory text-charcoal" suppressHydrationWarning>
        <MagneticCursor />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
