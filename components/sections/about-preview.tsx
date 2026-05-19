import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Gem, Rocket, Sparkles } from "lucide-react";

const values = [
  {
    title: "Progress & Innovation",
    description:
      "We use modern technologies, thoughtful strategy, and fast iteration to turn strong ideas into future-ready digital products.",
    icon: Rocket,
  },
  {
    title: "Trust & Transparency",
    description:
      "From planning to launch, we keep communication clear, decisions practical, and every step aligned with your business goals.",
    icon: BadgeCheck,
  },
  {
    title: "Confidence & Quality",
    description:
      "Every interface, feature, and workflow is shaped with detail, reliability, and the premium feeling your brand deserves.",
    icon: Gem,
  },
];

const stats = [
  { value: "01", label: "Strategy-first planning" },
  { value: "02", label: "Clean scalable builds" },
  { value: "03", label: "Launch-ready execution" },
];

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-black py-20 text-white md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/about-bg.png"
          alt="About Moon Technology background"
          fill
          sizes="100vw"
          priority={false}
          className="h-full w-full object-contain object-center opacity-90"
        />

        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.72))]" />
      </div>

      {/* Soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-white/10 blur-[120px]" />

      {/* Bottom grid */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[180px] w-[96%] max-w-[1200px] -translate-x-1/2 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-15 [mask-image:linear-gradient(to_top,white,transparent)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Content */}
          <div>
<p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/55 sm:text-xs">
         Who are we
        </p>
            <h2 className="max-w-4xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
              We shape digital ideas into premium software experiences
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
              Moon Technology partners with ambitious brands and businesses to
              design, develop, and launch modern platforms that feel beautiful,
              work smoothly, and scale with confidence.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition duration-300 hover:scale-[1.03]"
              >
                Learn more about us
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-7 py-4 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-white/10"
              >
                Start a project
              </Link>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[40px] bg-white/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-black/30 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

              <div className="relative mx-auto flex aspect-square max-w-[360px] items-center justify-center rounded-[32px] border border-white/10 bg-white/[0.04]">
                <div className="absolute inset-8 rounded-[36%] bg-gradient-to-br from-white/16 via-white/5 to-transparent blur-sm" />

                <Image
                  src="/starmoon.png"
                  alt="Moon Technology mark"
                  width={260}
                  height={260}
                  className="relative z-10 h-auto w-[72%] object-contain opacity-95 drop-shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-black/25 p-4 backdrop-blur-md"
                  >
                    <p className="font-serif text-3xl text-white">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-white/60">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Value Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="group rounded-[28px] border border-white/10 bg-black/30 p-7 shadow-[0_16px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 transition group-hover:bg-white group-hover:text-black">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-serif text-2xl leading-tight text-white sm:text-3xl">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/68">
                  {value.description}
                </p>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}