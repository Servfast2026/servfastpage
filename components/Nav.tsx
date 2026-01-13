"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiChevronDown,
} from "react-icons/fi";

import { services } from "@/data/services";

type LinkItem = {
  label: string;
  href: string;
  submenu?: { label: string; href: string }[];
};

const PHONE_NUMBER = "+18352223797";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobile, setActiveMobile] = useState<string | null>(null);

  const links: LinkItem[] = [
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

  return (
    <header className="fixed top-0 z-50 w-full bg-white">
      {/* TOP BAR */}
      <div className="flex items-center justify-end bg-[#0B2A4A] px-6 py-2 text-white text-sm">
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="flex items-center gap-2 font-semibold"
        >
          <FiPhone />
          <span className="text-[#FFC83D]">+1 835 222 3797</span>
        </a>
      </div>

      {/* MAIN NAV */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 font-montserrat">
        {/* LOGO */}
        <Link href="/" className="relative h-10 w-40">
          <Image
            src="/logo.png"
            alt="ServFast"
            fill
            priority
            className="object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden items-center gap-10 text-[18px] font-semibold text-[#0B2A4A] md:flex">
          {links.map((link) => (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() =>
                link.submenu && setActiveDropdown(link.label)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href={link.href} className="flex items-center gap-1">
                {link.label}
                {link.submenu && <FiChevronDown size={16} />}
              </Link>

              {/* DESKTOP DROPDOWN */}
              <AnimatePresence>
                {link.submenu && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-4 w-72 bg-white shadow-lg"
                  >
                    <ul className="py-3">
                      {link.submenu.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            className="block px-5 py-2 text-sm text-[#0B2A4A] hover:bg-[#f3f8fa]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        {/* DESKTOP CTA → CALL */}
        <div className="hidden md:block">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="bg-[#E43D26] px-7 py-3 text-lg font-bold text-white transition hover:bg-[#c7331f]"
          >
            Contact Us
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-3xl text-[#0B2A4A]"
        >
          <FiMenu />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0B2A4A] px-6 py-10 font-montserrat text-white"
          >
            {/* TOP */}
            <div className="flex items-center justify-between">
              <Link href="/" className="relative h-10 w-40">
                <Image
                  src="/logo.png"
                  alt="ServFast"
                  fill
                  className="object-contain"
                />
              </Link>

              <button onClick={() => setOpen(false)}>
                <FiX className="text-3xl" />
              </button>
            </div>

            {/* MENU */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-16 flex flex-col gap-6 text-lg font-semibold"
            >
              {links.map((link) => (
                <li key={link.label}>
                  {!link.submenu && (
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block"
                    >
                      {link.label}
                    </Link>
                  )}

                  {link.submenu && (
                    <>
                      <button
                        onClick={() =>
                          setActiveMobile(
                            activeMobile === link.label
                              ? null
                              : link.label
                          )
                        }
                        className="flex w-full items-center justify-between"
                      >
                        {link.label}
                        <FiChevronDown />
                      </button>

                      <AnimatePresence>
                        {activeMobile === link.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-3 space-y-3 pl-4 text-base text-white/80"
                          >
                            {link.submenu.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </li>
              ))}
            </motion.ul>

            {/* MOBILE CTA → CALL */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="mt-auto mb-6 w-full bg-[#E43D26] py-4 text-center text-lg font-bold"
            >
              Call Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
