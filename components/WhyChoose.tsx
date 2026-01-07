"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyChoose() {
  return (
    <section className="relative bg-[#f5f5f4]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* IMAGE (CLIPPED) */}
        <div
          className="
            relative
            min-h-[420px]
            lg:min-h-[620px]
            overflow-hidden
          "
          style={{
            clipPath:
              "polygon(0 0, 92% 0, 100% 100%, 0% 100%)",
          }}
        >
          <Image
            src="/why.jpg" // tu imagen
            alt="ServFast vehicles"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* CONTENT */}
        <div className="flex items-center px-6 py-20 lg:px-20">
          <div className="max-w-xl font-montserrat text-[#2b3b48]">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 block text-sm font-semibold uppercase tracking-wide text-[#E43D26]"
            >
              Why Choose ServFast?
            </motion.span>

            {/* BLOCK 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold leading-tight">
                Faster to any size disaster™
              </h2>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                We operate with rapid response teams strategically positioned to
                reach most service areas within hours.
              </p>
            </motion.div>

            <hr className="my-10 border-[#eaeaea]" />

            {/* BLOCK 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold">Available 24/7</h3>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                Emergencies don’t wait. Our team is available day and night to
                dispatch help immediately.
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
                Highly trained professionals
              </h3>
              <p className="mt-4 text-[17px] leading-[30px] text-[#2b3b48]/80">
                Our certified specialists bring decades of combined experience
                in cleaning and restoration services.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
