import React from "react";
import { services } from "@/data/services";
import { notFound } from "next/navigation";
import {
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineClock,
} from "react-icons/hi2";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

/* ICON MAP (SIN JSX.Element) */
const icons: Record<string, React.ReactNode> = {
  "deep-cleaning": <HiOutlineSparkles size={48} />,
  "general-cleaning": <HiOutlineSparkles size={48} />,
  "cleaning-residential-commercial": <HiOutlineSparkles size={48} />,
  "windows-cleaning": <HiOutlineSparkles size={48} />,
  mold: <HiOutlineShieldCheck size={48} />,
  "water-damage": <HiOutlineClock size={48} />,
  "fire-damage": <HiOutlineShieldCheck size={48} />,
  demolition: <HiOutlineShieldCheck size={48} />,
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;

  const service = services.find((s) => s.slug === slug);
  if (!service) return notFound();

  return (
    <main className="font-montserrat text-[#0B2A4A]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2A4A] to-[#0E355F] text-white">
        {/* subtle diagonal */}
        <div className="absolute inset-0 bg-[linear-gradient(165deg,transparent_60%,rgba(255,255,255,0.04)_60%)]" />

        <div className="relative mx-auto max-w-6xl px-6 py-32">
          <div className="max-w-3xl">
            <div className="mb-6 text-white/80">
              {icons[service.slug]}
            </div>

            <h1 className="text-4xl font-bold md:text-5xl">
              {service.name}
            </h1>

            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">
              Professional Service You Can Trust
            </h2>

            <p className="mt-6 text-lg text-gray-700 leading-relaxed">
              ServFast delivers reliable, detail-oriented services for
              residential and commercial properties. Our focus is quality,
              safety, and long-term results.
            </p>
          </div>

          <div className="space-y-10">
            <SimpleFeature
              icon={<HiOutlineShieldCheck />}
              title="Certified Professionals"
              text="Experienced, trained and insured technicians."
            />
            <SimpleFeature
              icon={<HiOutlineClock />}
              title="Fast & Reliable"
              text="Quick response times with professional execution."
            />
            <SimpleFeature
              icon={<HiOutlineSparkles />}
              title="High Quality Results"
              text="Attention to detail and guaranteed standards."
            />
          </div>
        </div>
      </section>

      {/* SOFT HIGHLIGHT */}
      <section className="bg-[#f6f9fc]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {[
              "Residential & Commercial",
              "Safety First",
              "Detail Oriented",
              "Trusted Results",
            ].map((item) => (
              <div key={item}>
                <p className="text-lg font-semibold">{item}</p>
                <span className="mt-2 block h-1 w-12 bg-[#E43D26] mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold">
            Need {service.name}?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Contact ServFast today and let our team handle your service
            with professionalism and care.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center justify-center gap-2 bg-[#E43D26] px-10 py-4 font-bold transition hover:bg-[#c7331f]"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}

/* FEATURE BLOCK */
function SimpleFeature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-3xl text-[#E43D26]">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold">
          {title}
        </h3>
        <p className="mt-2 text-gray-600">
          {text}
        </p>
      </div>
    </div>
  );
}
