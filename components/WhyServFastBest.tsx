"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyServFastBest() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* CONTENT */}
        <div className="flex items-center px-6 py-20 lg:px-20">
          <div className="max-w-xl font-montserrat text-[#2b3b48]">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 block text-sm font-semibold uppercase tracking-wide text-[#E43D26]"
            >
              The ServFast Difference
            </motion.span>

            {/* BLOCK 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold leading-tight">
                Industry-leading service standards
              </h2>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                Every ServFast project follows strict quality protocols to
                ensure consistent, reliable, and professional results — no
                shortcuts, no compromises.
              </p>
            </motion.div>

            <hr className="my-10 border-[#eaeaea]" />

            {/* BLOCK 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold">
                Proven expertise across services
              </h3>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                From demolition and restoration to specialty cleaning, our team
                brings hands-on expertise backed by real-world results.
              </p>
            </motion.div>

            <hr className="my-10 border-[#eaeaea]" />

            {/* BLOCK 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold">
                Trusted by homeowners & businesses
              </h3>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                Our reputation is built on trust, transparency, and results —
                earning long-term relationships with clients who expect the
                best.
              </p>
            </motion.div>
          </div>
        </div>

        {/* IMAGE (CLIPPED RIGHT) */}
        <div
          className="
            relative
            min-h-[420px]
            lg:min-h-[620px]
            overflow-hidden
          "
          style={{
            clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
        >
          <Image
            src="/why-2.jpg" // tu imagen (camiones, equipo, obra)
            alt="ServFast professional services"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
