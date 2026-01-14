import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="font-montserrat text-[#0B2A4A]">
      {/* HERO WITH TEXTURE */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background image */}
        <Image
          src="/about.jpg"
          alt="ServFast professional services"
          fill
          priority
          className="object-cover"
        />

        {/* Dark cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2A4A]/90 via-[#0B2A4A]/30 to-[#0B2A4A]/95" />

        {/* EXTRA DARK OVERLAY */}
        <div className="absolute inset-0 bg-[#0B2A4A]/50" />

        {/* Orange glow accent */}
        <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-[#E43D26]/20 blur-[120px]" />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{ backgroundImage: "url('/noise.png')" }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-36 text-white">
          <span className="inline-block border-l-2 border-[#E43D26] pl-4 text-sm font-semibold uppercase tracking-widest text-[#E43D26]">
            About ServFast
          </span>

          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Built on speed,
            <br />
            responsibility,
            <br />
            and trust.
          </h1>

          <p className="mt-10 max-w-3xl text-xl leading-relaxed text-white/80">
            ServFast delivers professional cleaning, restoration, and demolition
            services for residential and commercial properties across
            Pennsylvania — responding when it matters most with precision,
            responsibility, and care.
          </p>

          {/* Divider */}
          <div className="mt-14 h-[2px] w-24 bg-[#E43D26]" />
        </div>

        {/* Bottom fade */}
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-[#f6f9fc]">
        <div className="mx-auto max-w-6xl px-6 py-32">
          <div className="grid gap-24 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold">Our Philosophy</h2>

              <p className="mt-8 text-lg leading-relaxed text-gray-700">
                We know emergencies don’t wait. That’s why ServFast is built
                around a 24/7 response mindset — fast decisions, clear
                communication, and execution without compromise.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-gray-700">
                From routine cleaning to complex restoration and demolition,
                every service is delivered with precision, safety, and respect
                for your property.
              </p>
            </div>

            <div className="relative rounded-xl bg-white p-10 shadow-xl">
              <h2 className="text-3xl font-semibold">How We Work</h2>

              <ul className="mt-10 space-y-6 text-lg text-gray-700">
                <li>
                  <strong className="text-[#0B2A4A]">Respond fast.</strong>{" "}
                  Immediate action when time is critical.
                </li>
                <li>
                  <strong className="text-[#0B2A4A]">Work responsibly.</strong>{" "}
                  Safety-first operations.
                </li>
                <li>
                  <strong className="text-[#0B2A4A]">Deliver quality.</strong>{" "}
                  Professional-grade results.
                </li>
                <li>
                  <strong className="text-[#0B2A4A]">Stay available.</strong>{" "}
                  24/7 client support.
                </li>
              </ul>

              {/* Card accent */}
              <span className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-[#E43D26]/10" />
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-36 text-center">
          <p className="text-3xl font-semibold leading-relaxed">
            ServFast is not just a service provider.
          </p>

          <p className="mt-6 text-3xl font-semibold leading-relaxed text-[#E43D26]">
            We are a response partner you can rely on.
          </p>

          <span className="mx-auto mt-10 block h-1 w-20 bg-[#E43D26]" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-28 text-center">
          <h2 className="text-4xl font-bold">Let’s work together</h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/80">
            Contact ServFast today and experience professional service when you
            need it most.
          </p>

          <a
            href="tel:+18352223797"
            className="mt-12 inline-flex items-center justify-center bg-[#E43D26] px-12 py-5 font-bold tracking-wide transition hover:bg-[#c7331f]"
          >
            Call Now
          </a>
        </div>
      </section>
    </main>
  );
}
