export default function AboutPage() {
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

  return (
    <section className="bg-[#deecea] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              About Moon Technology
            </p>

            <h1 className="font-serif text-5xl leading-none text-slate-950 md:text-6xl">
              A premium technology partner for modern businesses
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              We combine design sensitivity, product thinking, and clean
              engineering to create websites and software experiences that feel
              polished, modern, and effective.
            </p>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Our work is rooted in clarity, conversion, and craftsmanship. We
              care about how a product looks, how it performs, and how it makes
              your business feel more confident in the market.
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[420px]">
            <div className="absolute inset-8 rounded-[40%] bg-gradient-to-br from-violet-500 via-blue-600 to-cyan-400 opacity-95 blur-[1px]" />
            <div className="absolute inset-0 rounded-[36%] border border-white/30 bg-white/10 shadow-[0_0_60px_rgba(70,90,255,0.35)] backdrop-blur-sm" />
            <div className="absolute inset-[18%] rounded-[34%] border border-white/25 bg-black/10" />
            <div className="absolute inset-[32%] rounded-[30%] bg-white/15 backdrop-blur-sm" />
            <div className="absolute -bottom-8 left-1/2 h-14 w-3/4 -translate-x-1/2 rounded-full bg-black/10 blur-2xl" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-[28px] border border-black/8 bg-white/55 p-8 shadow-[0_10px_30px_rgba(11,13,18,0.06)] backdrop-blur-sm"
            >
              <h3 className="font-serif text-3xl text-slate-950">
                {value.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}