"use client";

import { motion } from "framer-motion";
import { Drop, HouseSimple, Buildings } from "phosphor-react";

export default function Services() {
  const services = [
    {
      title: "ServFast Process",
      desc: "Effective solution for any type of service in any location with an advanced cleaning, demolition and more system",
      icon: Drop,
      href: "#",
    },
    {
      title: "Home Cleaning",
      desc: "Sparkling clean homes enhance your family’s well-being.",
      icon: HouseSimple,
      href: "#",
    },
    {
      title: "Business Cleaning",
      desc: "Our commercial cleaning services create happier employees and customers.",
      icon: Buildings,
      href: "#",
    },
  ];

  return (
    <section className="relative bg-[#f3f8fa] py-32">
      <div className="mx-auto max-w-[1100px] px-6 font-montserrat">
        {/* TITLE */}
        <div className="mb-20 text-center">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0B2A4A]">
            ServFast
          </h3>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-[#0B2A4A] md:text-5xl">
            House Cleaning <br />
            and Maid Services
          </h2>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <motion.a
                key={service.title}
                href={service.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="
                  group
                  rounded-[18px]
                  border
                  border-[#d7e5ec]
                  bg-white
                  px-10
                  py-14
                  text-center
                  transition
                  hover:border-[#b7d4df]
                "
              >
                {/* ICON */}
                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#eef5f8]">
                  <Icon
                    size={44}
                    weight="thin"
                    className="text-[#0B2A4A]"
                  />
                </div>

                <h3 className="mb-5 text-xl font-semibold text-[#0B2A4A]">
                  {service.title}
                </h3>

                <p className="mx-auto mb-10 max-w-[260px] text-[18px] leading-[32px] text-[#0B2A4A]/75">
                  {service.desc}
                </p>

                <span
                  className="
                    inline-flex
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#c7d800]
                    px-7
                    py-2
                    text-sm
                    font-semibold
                    text-[#0B2A4A]
                    transition
                    hover:bg-[#c7d800]
                    hover:text-white
                  "
                >
                  Learn More
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
