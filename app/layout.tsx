// app/layout.tsx
import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.servfastpa.com"),
  title: {
    default:
      "ServFast | Professional Cleaning & Demolition Services in Pennsylvania",
    template: "%s | ServFast",
  },
  description:
    "ServFast provides professional residential and commercial cleaning services, deep cleaning, demolition, and restoration services across Pennsylvania and surrounding areas. Available 24/7 with fast and reliable service.",
  keywords: [
    // Core services
    "professional cleaning services",
    "residential cleaning services",
    "commercial cleaning services",
    "deep cleaning services",
    "house cleaning services",
    "office cleaning services",
    "carpet cleaning services",
    "window cleaning services",
    "demolition services",
    "emergency cleaning services",
    "24/7 cleaning services",

    // Cities & locations
    "cleaning services in Philadelphia",
    "cleaning services in Allentown",
    "cleaning services in Harrisburg",
    "cleaning services in Reading",
    "cleaning services in Bethlehem",
    "cleaning services in Lancaster",
    "professional cleaning services Emmaus",
    "residential cleaning Trexlertown",
    "commercial cleaning Poconos",
    "deep cleaning services Schnecksville",
    "house cleaning Stroudsburg",
    "office cleaning Jim Thorpe",
    "carpet cleaning Nazareth",
    "window cleaning Palmerton",

    // Demolition
    "demolition Bethlehem",
    "demolition Allentown",
    "residential demolition services",
    "commercial demolition services",

    // Extended local coverage
    "Emmaus",
    "Trexlertown",
    "Schnecksville",
    "Macungie",
    "Northampton",
    "Nazareth",
    "Lehigh Valley cleaning services",
    "Pennsylvania cleaning company",
  ],
  applicationName: "ServFast",
  authors: [{ name: "ServFast" }],
  creator: "ServFast",
  publisher: "ServFast",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.servfastpa.com",
    siteName: "ServFast",
    title:
      "ServFast | Professional Cleaning & Demolition Services in Pennsylvania",
    description:
      "Professional residential and commercial cleaning, deep cleaning, demolition and restoration services in Pennsylvania. ServFast is available 24/7 to respond when you need us.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ServFast Cleaning and Demolition Services",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bebas.variable}>
      <body className="bg-black text-white antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
