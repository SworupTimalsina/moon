import Link from "next/link";

export function CTASection() {
  return (
    <section className="bg-[#f5f5f3] px-4 pb-20 pt-6 md:px-6 md:pb-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="relative overflow-hidden rounded-[36px] bg-black px-6 py-14 text-white md:px-10 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_30%)]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
              Let’s build something exceptional
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
              Ready to launch your next digital experience?
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              From brand websites to custom platforms, Moon Technology helps
              businesses move with elegance, speed, and confidence.
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:scale-[1.03]"
              >
                Book a discovery call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}