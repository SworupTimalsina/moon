"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Quote, Sparkles, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Founder, Nova Commerce",
    quote:
      "Moon Technology translated our ideas into an experience that looked premium, felt fast, and made our brand finally feel established.",
    image: "/client.jpg",
  },
  {
    name: "Sophia Clarke",
    role: "Director, Vertex Studio",
    quote:
      "The team was thoughtful, highly responsive, and incredibly strong in both execution and design clarity. We trusted them from day one.",
    image: "/client.jpg",
  },
  {
    name: "Daniel Kim",
    role: "Product Lead, Orbit Systems",
    quote:
      "They didn’t just build screens. They helped us shape the product, simplify the experience, and present the company at a much higher level.",
    image: "/client.jpg",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-black py-20 text-white md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/testimonials-bg.png"
          alt="Moon Technology testimonials background"
          fill
          sizes="100vw"
          priority={false}
          className="h-full w-full object-cover object-center opacity-80"
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.78))]" />
      </div>

      {/* Soft Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-white/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-[300px] w-[300px] rounded-full bg-white/10 blur-[110px]" />

      {/* Bottom grid */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[180px] w-[96%] max-w-[1200px] -translate-x-1/2 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-15 [mask-image:linear-gradient(to_top,white,transparent)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
<p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/55 sm:text-xs">
          Testomonials
        </p>

          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            What our clients say
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Simple, honest feedback from people who trusted Moon Technology to
            build their digital presence.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid overflow-hidden rounded-[34px] border border-white/10 bg-black/35 shadow-[0_24px_80px_rgba(0,0,0,0.48)] backdrop-blur-xl lg:grid-cols-[0.85fr_1.15fr]">
            {/* Image Side */}
            <div className="relative min-h-[320px] overflow-hidden bg-white/[0.04] lg:min-h-[520px]">
              <Image
                key={activeTestimonial.name}
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />

              {/* Floating Name Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
                <div className="mb-3 flex items-center gap-1 text-white">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-white text-white"
                    />
                  ))}
                </div>

                <h4 className="text-lg font-semibold text-white">
                  {activeTestimonial.name}
                </h4>

                <p className="mt-1 text-sm text-white/60">
                  {activeTestimonial.role}
                </p>
              </div>
            </div>

            {/* Text Side */}
            <div className="relative flex min-h-[420px] flex-col justify-center p-7 md:p-10 lg:p-12">
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                  <Quote className="h-6 w-6" />
                </div>

                <p className="font-serif text-3xl leading-tight text-white md:text-4xl">
                  “{activeTestimonial.quote}”
                </p>

                <div className="mt-9 h-px w-full bg-gradient-to-r from-white/25 to-transparent" />

                <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-white/45">
                      Client Review
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={previousTestimonial}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white/75 transition hover:bg-white hover:text-black"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={nextTestimonial}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white/75 transition hover:bg-white hover:text-black"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Dots */}
                <div className="mt-8 flex items-center gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeIndex === index
                          ? "w-9 bg-white"
                          : "w-2.5 bg-white/25 hover:bg-white/50"
                      }`}
                      aria-label={`Show testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}