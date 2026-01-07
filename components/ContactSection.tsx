"use client";

import { motion } from "framer-motion";
import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#0B2A4A] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* LEFT INFO */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block text-sm font-semibold uppercase tracking-wide text-[#E43D26]"
            >
              Contact ServFast
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-4 text-3xl font-extrabold leading-tight"
            >
              Let’s talk about your project
            </motion.h2>

            <p className="mt-6 max-w-md text-white/80 leading-relaxed">
              Need fast, professional service? Reach out to ServFast and our team
              will get back to you as soon as possible.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-10 space-y-6 text-lg">
              <div className="flex items-center gap-4">
                <FiPhone className="text-[#FFC83D]" />
                <a
                  href="tel:+18352223797"
                  className="hover:underline"
                >
                  +1 835 222 3797
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FiMail className="text-[#FFC83D]" />
                <a
                  href="mailto:cts@servfastservices.com"
                  className="hover:underline"
                >
                  cts@servfastservices.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FiInstagram className="text-[#FFC83D]" />
                <a
                  href="https://www.instagram.com/servfast_us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @servfast_us
                </a>
              </div>
            </div>
          </div>

          {/* FORM */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-white p-8 text-[#0B2A4A] shadow-lg"
          >
            <div className="grid gap-6">
              <div>
                <label className="block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#E43D26] focus:outline-none"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#E43D26] focus:outline-none"
                  placeholder="you@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#E43D26] focus:outline-none"
                  placeholder="Tell us about your project"
                />
              </div>

              <button
                type="submit"
                className="mt-4 rounded-full bg-[#E43D26] py-4 font-bold text-white transition hover:bg-[#c7331f]"
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
