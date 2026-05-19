import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  MessageCircle,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const highlights = [
  "Premium website design",
  "Custom software solutions",
  "Fast launch support",
];

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-black px-4 py-20 text-white md:px-6 md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/cta-bg.png"
          alt="Moon Technology CTA background"
          fill
          sizes="100vw"
          priority={false}
          className="h-full w-full object-cover object-center opacity-75"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.18),rgba(0,0,0,0.88))]" />
      </div>

      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 top-20 h-[300px] w-[300px] rounded-full bg-white/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-black/30 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-8 lg:p-10">
          {/* Inner light lines */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Content */}
            <div className="max-w-3xl">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/55 sm:text-xs">
           Let’s build something exceptional
        </p>

              <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
                Ready to turn your idea into a polished digital product?
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
                From brand websites to custom platforms, Moon Technology helps
                businesses move with elegance, speed, and confidence.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition duration-300 hover:scale-[1.03]"
                >
                  Book a discovery call
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-7 py-4 text-sm font-medium text-white/90 backdrop-blur-md transition duration-300 hover:bg-white/10"
                >
                  View our work
                </Link>
              </div>
            </div>

            {/* Right Action Card */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[36px] bg-white/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl md:p-7">
                <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-white/10 blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                    <Rocket className="h-6 w-6" />
                  </div>

                  <h3 className="font-serif text-3xl leading-tight text-white">
                    Start with a simple conversation.
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/65">
                    Share your idea, goals, or current website problem. We will
                    help you shape the next clear step.
                  </p>

                  <div className="mt-7 space-y-3">
                    {highlights.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="h-4 w-4 text-white/75" />
                        <span className="text-sm text-white/70">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-black/35 px-6 py-4 text-sm font-medium text-white/90 transition hover:bg-white hover:text-black"
                  >
                    Let’s talk
                    <MessageCircle className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}