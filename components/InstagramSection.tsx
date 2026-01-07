"use client";

export default function InstagramSection() {
  const postUrl = "https://www.instagram.com/p/DIKLB6ZylRN/";

  return (
    <section className="bg-[#F6FAFC] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <span className="text-sm font-semibold uppercase text-[#E43D26]">
          From our Instagram
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-[#0B2A4A]">
          Real work. Real results.
        </h2>

        <p className="mt-4 max-w-xl text-[#0B2A4A]/70">
          Real ServFast jobs, before & afters, and team work in action.
        </p>

        <div className="mt-14 grid gap-12 md:grid-cols-2 items-start">
          {/* LEFT */}
          <div>
            <h3 className="text-2xl font-bold text-[#0B2A4A]">
              Fast & Effective Solutions
            </h3>

            <p className="mt-4 text-[#0B2A4A]/70 leading-relaxed">
              Every project we share is a real ServFast response — fast,
              professional, and done right the first time.
            </p>

            <a
              href={postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block font-semibold text-[#E43D26] hover:underline"
            >
              View on Instagram →
            </a>
          </div>

      <div className="flex justify-center mt-12 md:justify-end md:-mt-70">
  <div className="w-[320px] md:w-[360px] h-[560px] md:h-[640px] overflow-hidden rounded-2xl border bg-white shadow-md">
    <iframe
      src={`${postUrl}embed`}
      className="h-full w-full"
      frameBorder="0"
      scrolling="no"
      allowTransparency
    />
  </div>
</div>


        </div>
      </div>
    </section>
  );
}
