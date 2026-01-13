import { locations } from "@/data/locations";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;

  const location = locations.find((l) => l.slug === slug);
  if (!location) return notFound();

  return (
    <main className="font-montserrat text-[#0B2A4A]">
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <h1 className="text-4xl font-bold">
            ServFast in {location.name}
          </h1>

          <p className="mt-4 text-lg text-white/80">
            Professional services available in {location.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-2xl font-bold mb-6">
          Our Coverage Area
        </h2>

        <div className="aspect-video w-full overflow-hidden">
          <iframe
            src={location.map}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
