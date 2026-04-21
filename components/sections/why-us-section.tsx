import Image from "next/image";
import { Code2, ShieldCheck, Zap, Users } from "lucide-react";

const whyUsItems = [
  {
    title: "Engineering-First Approach",
    description:
      "We build with clean architecture, scalability, and long-term performance in mind.",
    icon: Code2,
  },
  {
    title: "Reliable & Secure Delivery",
    description:
      "Every solution is crafted with stability, security, and maintainability at its core.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Execution",
    description:
      "We move efficiently from idea to launch without sacrificing quality or detail.",
    icon: Zap,
  },
  {
    title: "Business-Focused Solutions",
    description:
      "We do not just build software — we create digital products aligned with real business growth.",
    icon: Users,
  },
];

export function WhyUsSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/projecting22.png"
          alt="Why us background"
          fill
          priority={false}
          className="object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_55%)]" />

      {/* Extra blur layer for premium feel */}
      <div className="absolute inset-0 backdrop-[blur(2px)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
            Why Us
          </p>

          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Why businesses choose Moon Technology
          </h2>

          <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
            We combine modern design, strong engineering, and practical
            business thinking to create digital products that feel premium and
            perform reliably.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {whyUsItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-[28px] border border-white/10 bg-white/[0.05] p-7 shadow-[0_16px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Icon className="h-6 w-6 text-white/85" />
                </div>

                <h3 className="font-serif text-2xl text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {item.description}
                </p>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}