// app/layout.tsx
import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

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

    "demolition Bethlehem",
    "demolition Allentown",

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
      "Professional residential and commercial cleaning, deep cleaning, demolition and restoration services in Pennsylvania. Available 24/7 with fast and reliable service.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ServFast Professional Cleaning & Demolition Services",
      },
      {
        url: "/og-image-square.jpg",
        width: 800,
        height: 800,
        alt: "ServFast Cleaning Services Pennsylvania",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ServFast | Professional Cleaning & Demolition Services in Pennsylvania",
    description:
      "Professional residential and commercial cleaning, deep cleaning and demolition services in Pennsylvania. Available 24/7.",
    images: ["/og-image.jpg"],
    creator: "@servfast_us",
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
        <LenisProvider>
          <Nav />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
