"use client";

import Image from "next/image";
import Link from "next/link";
import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";
import { services } from "@/data/services";

type LinkItem = {
  label: string;
  href: string;
  submenu?: { label: string; href: string }[];
};

const NAV_LINKS: LinkItem[] = [
  {
    label: "Services",
    href: "/services",
    submenu: services.map((service) => ({
      label: service.name,
      href: `/services/${service.slug}`,
    })),
  },
  {
    label: "Our Locations",
    href: "/locations",
    submenu: [
      { label: "Pennsylvania", href: "/locations/pennsylvania" },
      { label: "Allentown", href: "/locations/allentown" },
      { label: "Washington DC", href: "/locations/washington-dc" },
      { label: "Maryland", href: "/locations/maryland" },
      { label: "Virginia", href: "/locations/virginia" },
    ],
  },
  { label: "Our Mission", href: "/our-mission" },
  { label: "About ServFast", href: "/about" },
];

const PHONE_NUMBER = "+18352223797";

export default function Footer() {
  return (
    <footer className="bg-[#0B2A4A] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <div className="relative h-10 w-40">
              <Image
                src="/logo.png"
                alt="ServFast"
                fill
                className="object-contain"
              />
            </div>

            <p className="mt-6 max-w-xs text-sm text-white/70 leading-relaxed">
              Fast & effective professional cleaning, demolition, and restoration
              services you can trust.
            </p>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#FFC83D]">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              {NAV_LINKS[0].submenu?.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#FFC83D]">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              {NAV_LINKS.filter(
                (link) => !link.submenu
              ).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#FFC83D]">
              Contact
            </h4>

            <div className="space-y-4 text-sm text-white/80">
              <div className="flex items-center gap-3">
                <FiPhone />
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-white">
                  +1 835 222 3797
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FiMail />
                <a
                  href="mailto:cts@servfastservices.com"
                  className="hover:text-white"
                >
                  cts@servfastservices.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FiInstagram />
                <a
                  href="https://www.instagram.com/servfast_us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  @servfast_us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row">
          <span>
            © {new Date().getFullYear()} ServFast. All rights reserved.
          </span>

          <span>
            Developed by{" "}
            <a
              href="https://codew.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#FFC83D]"
            >
              Codew
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
