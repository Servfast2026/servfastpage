"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden">
      {/* BACKGROUND IMAGE CON CORTE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.webp')",
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
        }}
      />

      {/* OVERLAY */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,0.6), rgba(255,255,255,0.7), rgba(255,255,255,0.6))",
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-center px-6">
        <div className="max-w-2xl font-montserrat">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold uppercase tracking-wide text-[#E43D26]"
          >
            Professional Cleaning Services
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-4xl font-extrabold leading-tight text-[#0B2A4A] md:text-5xl"
          >
            Fast & Effective <br />
            <span className="text-[#E43D26]">Cleaning Solutions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 text-[20px] leading-[34px] text-[#0B2A4A]/80"
          >
            Reliable residential and commercial cleaning services designed
            to save you time and deliver real results.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="rounded-full bg-[#E43D26] px-7 py-3 text-lg font-bold text-white transition hover:bg-[#c7331f]"
            >
              Contact Us
            </a>

            <a
              href="#services"
              className="rounded-full border-2 border-[#0B2A4A] px-7 py-3 text-lg font-bold text-[#0B2A4A] transition hover:bg-[#0B2A4A] hover:text-white"
            >
              View Services
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
