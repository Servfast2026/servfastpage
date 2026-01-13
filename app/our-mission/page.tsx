export default function OurMissionPage() {
  return (
    <main className="font-montserrat text-[#0B2A4A]">
      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0B2A4A] to-[#0E355F] text-white">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <h1 className="text-4xl font-bold md:text-5xl">
            Our Mission
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-white/80 leading-relaxed">
            Reliable service, fast response, and professional execution
            when it matters most.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-20 md:grid-cols-2">
          {/* MAIN TEXT */}
          <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
            <p>
              At <strong>ServFast</strong>, we specialize in providing
              high-quality cleaning and construction services for
              residential and commercial properties. Our mission is to
              deliver fast, efficient, and reliable solutions tailored
              to each client’s needs.
            </p>

            <p>
              We understand that unexpected situations don’t follow a
              schedule. That’s why we operate <strong>24/7</strong>,
              ready to respond whenever you need us. From deep cleaning
              and maintenance to remodeling and construction projects,
              our team is prepared to act with precision and care.
            </p>

            <p>
              We don’t just provide services.{" "}
              <strong>We provide peace of mind</strong>. Every decision
              we make is guided by responsibility, speed, and a
              customer-focused approach.
            </p>
          </div>

          {/* PRINCIPLES */}
          <div className="space-y-10">
            <Principle
              title="Availability & Speed"
              text="We are available 24/7 to respond quickly and efficiently, regardless of the situation."
            />

            <Principle
              title="Professional Standards"
              text="Our work is executed with attention to detail, safety standards, and proven processes."
            />

            <Principle
              title="Customer Commitment"
              text="We adapt our services to your needs, ensuring reliable results and long-term trust."
            />
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="bg-[#f6f9fc]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-2xl font-semibold">
            When you need us, we’re there.
          </p>
          <p className="mt-2 text-xl font-bold text-[#E43D26]">
            Always.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold">
            Ready to work with ServFast?
          </h2>

          <p className="mt-4 max-w-2xl text-white/80">
            Contact our team and experience professional service you can
            rely on.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-block bg-[#E43D26] px-10 py-4 font-bold transition hover:bg-[#c7331f]"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}

/* SIMPLE TEXT PRINCIPLE */
function Principle({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div>
      <h3 className="text-xl font-semibold">
        {title}
      </h3>
      <div className="mt-3 h-[2px] w-12 bg-[#E43D26]" />
      <p className="mt-4 text-gray-600 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
