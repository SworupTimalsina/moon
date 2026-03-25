function BrandOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div className="absolute inset-8 rounded-[40%] bg-gradient-to-br from-neutral-900 via-neutral-700 to-neutral-400 opacity-95 blur-[1px]" />
      <div className="absolute inset-0 rounded-[36%] border border-white/20 bg-white/10 shadow-[0_0_50px_rgba(0,0,0,0.12)] backdrop-blur-sm" />
      <div className="absolute inset-[18%] rounded-[34%] border border-white/20 bg-black/10" />
      <div className="absolute inset-[32%] rounded-[30%] bg-white/20 backdrop-blur-sm" />
      <div className="absolute -bottom-8 left-1/2 h-14 w-3/4 -translate-x-1/2 rounded-full bg-black/10 blur-2xl" />
    </div>
  );
}

const values = [
  {
    title: "Progress & Innovation",
    description:
      "We build with clarity, keep learning fast, and use modern technologies to create future-ready digital products.",
  },
  {
    title: "Trust & Transparency",
    description:
      "Clear communication, practical advice, and honest collaboration are part of every engagement we take on.",
  },
  {
    title: "Confidence & Quality",
    description:
      "We care deeply about execution, detail, and the feeling your product gives the people who use it.",
  },
];

export function AboutPreview() {
  return (
    <section className="bg-[#f5f5f3] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
              Who we are
            </p>

            <h2 className="max-w-3xl font-serif text-4xl leading-none text-black sm:text-5xl md:text-6xl">
              We create platforms as if they were our own
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-black/65 md:text-lg">
              Moon Technology partners with brands and businesses to design
              thoughtful digital products with clarity, intent, and premium
              execution.
            </p>
          </div>

          <div className="px-4">
            <BrandOrb />
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-[28px] border border-black/10 bg-white/75 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-sm"
            >
              <h3 className="font-serif text-3xl text-black">{value.title}</h3>

              <p className="mt-4 text-sm leading-7 text-black/65">
                {value.description}
              </p>

              <div className="mt-8 h-40 rounded-[24px] bg-gradient-to-br from-white to-[#e7e7e3]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}