import Image from "next/image";
import { services } from "@/data/services";
import { notFound } from "next/navigation";
import {
  HiOutlineShieldCheck,
  HiOutlineClock,
  HiOutlineSparkles,
} from "react-icons/hi2";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;

  const service = services.find((s) => s.slug === slug);
  if (!service) return notFound();

  return (
    <main className="font-montserrat text-[#0B2A4A]">
      {/* HERO – SERVPRO STYLE */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid items-center gap-16 md:grid-cols-2">
            {/* LEFT CONTENT */}
            <div>
              <span className="mb-3 inline-block text-sm font-semibold uppercase text-[#E43D26]">
                Professional Services
              </span>

              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                {service.name}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
                {service.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="tel:+18352223797"
                  className="inline-flex items-center justify-center bg-[#E43D26] px-8 py-4 text-base font-bold text-white transition hover:bg-[#c7331f]"
                >
                  Call Now – 24/7 Service
                </a>

                <span className="text-sm font-medium text-gray-500">
                  Fast • Reliable • Professional
                </span>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>


      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">
              Professional Service You Can Trust
            </h2>

            <p className="mt-6 text-lg text-gray-700 leading-relaxed">
              ServFast delivers reliable, high-quality services for
              residential and commercial properties. We focus on safety,
              efficiency, and long-lasting results, no matter the size
              of the project.
            </p>
          </div>

          <div className="space-y-10">
            <Feature
              icon={<HiOutlineShieldCheck />}
              title="Certified & Insured"
              text="All services are performed by trained and insured professionals."
            />
            <Feature
              icon={<HiOutlineClock />}
              title="Fast Response"
              text="Available 24/7 to respond quickly when you need us most."
            />
            <Feature
              icon={<HiOutlineSparkles />}
              title="Quality Results"
              text="Detail-oriented work with professional standards you can trust."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold">
            Need {service.name}?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Contact ServFast today and let our team handle your service
            with professionalism and care.
          </p>

          <a
            href="tel:+18352223797"
            className="mt-10 inline-flex bg-[#E43D26] px-10 py-4 font-bold transition hover:bg-[#c7331f]"
          >
            Call Now
          </a>
        </div>
      </section>
    </main>
  );
}

function Feature({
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
      <div className="text-3xl text-[#E43D26]">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-gray-600 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
