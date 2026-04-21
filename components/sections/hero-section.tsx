export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-tech-bg.png')" }}
      />

      <div className="absolute inset-0 bg-black/58" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.55),rgba(0,0,0,0.82))]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 pb-24 pt-32 text-center sm:px-6 md:pt-36 lg:px-8">
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/55 sm:text-xs">
          Innovating the Future with Technology
        </p>

        <h1 className="max-w-5xl font-serif text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-[88px]">
          Where Ideas
          <br />
          Meets <span className="italic text-white/80">Code.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
        Moon Technology builds modern, scalable, and innovative digital solutions. 
        We create web applications, mobile apps, and custom software for clients around the world.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition duration-300 hover:scale-[1.03]"
          >
            Start with a conversation
          </a>

          <a
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/6 px-7 py-4 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-white/10"
          >
            Explore our work
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[180px] w-[96%] max-w-[1200px] -translate-x-1/2 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 [mask-image:linear-gradient(to_top,white,transparent)]" />

      <div className="pointer-events-none absolute bottom-[-2.5rem] left-1/2 h-[220px] w-full max-w-[1100px] -translate-x-1/2 blur-[60px] [background:radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.22),rgba(255,255,255,0.03)_28%,transparent_40%),radial-gradient(circle_at_25%_80%,rgba(255,255,255,0.14),transparent_30%),radial-gradient(circle_at_75%_80%,rgba(255,255,255,0.1),transparent_30%)]" />
    </section>
  );
}