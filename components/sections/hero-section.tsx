export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d12] text-white">
      <div className="mx-auto flex min-h-[88vh] w-full max-w-7xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6 lg:px-8">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/55">
          Premium Software Studio & Digital Agency
        </p>

        <h1 className="max-w-5xl font-serif text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-[88px]">
          Smart products.
          <br />
          Flexible tech.
          <br />
          Higher <span className="italic">impact.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
          Moon Technology crafts modern websites, digital products, and custom
          software experiences that help ambitious brands launch beautifully and
          grow with confidence.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-blue-600 to-cyan-400 px-7 py-4 text-sm font-medium text-white shadow-[0_0_40px_rgba(80,90,255,0.35)] transition duration-300 hover:scale-[1.03]"
          >
            Start with a conversation
          </a>

          <a
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-white/10"
          >
            Explore our work
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[180px] w-[96%] max-w-[1200px] -translate-x-1/2 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 [mask-image:linear-gradient(to_top,white,transparent)]" />

      <div className="pointer-events-none absolute bottom-[-2.5rem] left-1/2 h-[220px] w-full max-w-[1100px] -translate-x-1/2 blur-[36px] [background:radial-gradient(circle_at_50%_35%,rgba(73,200,255,0.55),rgba(73,200,255,0.05)_28%,transparent_40%),radial-gradient(circle_at_25%_80%,rgba(64,84,255,0.45),transparent_30%),radial-gradient(circle_at_75%_80%,rgba(124,77,255,0.38),transparent_30%)]" />
    </section>
  );
}