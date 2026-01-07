"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiMapPin,
  FiChevronDown,
} from "react-icons/fi";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobile, setActiveMobile] = useState<string | null>(null);

  const links = [
    {
      label: "Cleaning Services",
      href: "#",
      submenu: [
        { label: "Home Cleaning", href: "#" },
        { label: "Deep Cleaning", href: "#" },
        { label: "Move In / Out", href: "#" },
      ],
    },
    {
      label: "Disinfection Services",
      href: "#",
      submenu: [
        { label: "Residential", href: "#" },
        { label: "Commercial", href: "#" },
      ],
    },
    { label: "Our Process", href: "#" },
    { label: "About ServFast", href: "#" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full bg-white">
      {/* TOP BAR */}
      <div className="flex items-center justify-between bg-[#0B2A4A] px-6 py-2 text-white text-sm">
        <button className="flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-xs font-medium">
          <FiMapPin />
          Pennsylvania
        </button>

        <div className="flex items-center gap-2 font-semibold">
          <FiPhone />
          <span className="text-[#FFC83D]">+1 835 222 3797</span>
        </div>
      </div>

      {/* MAIN NAV */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 font-montserrat">
        {/* LOGO */}
        <div className="relative h-10 w-40">
          <Image
            src="/logo.png"
            alt="ServFast"
            fill
            priority
            className="object-contain"
          />
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden items-center gap-10 text-[18px] font-semibold text-[#0B2A4A] md:flex">
          {links.map((link) => (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a href={link.href} className="flex items-center gap-1">
                {link.label}
                {link.submenu && <FiChevronDown size={16} />}
              </a>

              {/* DESKTOP DROPDOWN */}
              <AnimatePresence>
                {link.submenu && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-4 w-56 rounded-xl border border-[#e2eef3] bg-white shadow-lg"
                  >
                    <ul className="py-3">
                      {link.submenu.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="block px-5 py-2 text-sm text-[#0B2A4A] hover:bg-[#f3f8fa]"
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        {/* DESKTOP CTA */}
        <div className="hidden md:block">
          <button className="rounded-full bg-[#E43D26] px-7 py-3 text-lg font-bold text-white hover:bg-[#c7331f] transition">
            Contact Us
          </button>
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
            className="fixed inset-0 z-50 bg-[#0B2A4A] px-6 py-10 text-white font-montserrat flex flex-col"
          >
            {/* TOP */}
            <div className="flex items-center justify-between">
              <div className="relative h-10 w-40">
                <Image
                  src="/logo.png"
                  alt="ServFast"
                  fill
                  className="object-contain"
                />
              </div>

              <button onClick={() => setOpen(false)}>
                <FiX className="text-3xl" />
              </button>
            </div>

            {/* MENU (CENTRADO) */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-16 flex flex-col gap-5 text-lg font-semibold"
            >
              {links.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() =>
                      setActiveMobile(
                        activeMobile === link.label ? null : link.label
                      )
                    }
                    className="flex w-full items-center justify-between"
                  >
                    {link.label}
                    {link.submenu && <FiChevronDown />}
                  </button>

                  <AnimatePresence>
                    {link.submenu && activeMobile === link.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 space-y-2 pl-4 text-sm text-white/80"
                      >
                        {link.submenu.map((sub) => (
                          <li key={sub.label}>
                            <a href={sub.href}>{sub.label}</a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </motion.ul>

            {/* CTA ABAJO */}
            <button className="mt-auto mb-6 w-full rounded-full bg-[#E43D26] py-4 text-lg font-bold">
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
