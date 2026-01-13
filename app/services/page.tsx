import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-32 font-montserrat">
      <h1 className="mb-12 text-4xl font-bold text-[#0B2A4A]">
        Our Services
      </h1>

      <div className="grid gap-8 md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="rounded-xl border border-gray-200 p-6 transition hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-[#0B2A4A]">
              {service.name}
            </h3>

            <p className="mt-3 text-gray-600">
              {service.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
