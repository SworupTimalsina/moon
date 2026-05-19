"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Sparkles,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const RECEIVER_EMAIL = "hello@moontechnology.com";

const projectTypes = [
  "Website Design",
  "Web App",
  "Mobile App",
  "Custom Software",
];

const highlights = [
  "Premium digital design",
  "Modern web development",
  "Clear project planning",
];

export default function ContactPage() {
  const [selectedType, setSelectedType] = useState("Website Design");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const company = String(formData.get("company") || "");
    const message = String(formData.get("message") || "");

    const subject = `New project inquiry from ${name || "Moon Technology website"}`;

    const body = `
Name: ${name}
Email: ${email}
Company: ${company}
Project Type: ${selectedType}

Message:
${message}
    `.trim();

    window.location.href = `mailto:${RECEIVER_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-black py-20 text-white md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/contact-bg.png"
          alt="Moon Technology contact background"
          fill
          sizes="100vw"
          priority={false}
          className="h-full w-full object-cover object-center opacity-75"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.18),rgba(0,0,0,0.90))]" />
      </div>

      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-white/10 blur-[140px]" />
      <div className="pointer-events-none absolute -left-24 bottom-20 h-[300px] w-[300px] rounded-full bg-white/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side */}
          <div>
           <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/55 sm:text-xs">
           Contact Us
        </p>

            <h1 className="max-w-3xl font-serif text-5xl leading-tight text-white md:text-7xl">
              Let’s create something worth launching.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              Share your idea, website problem, or software plan. Moon
              Technology will help you shape it into a premium digital
              experience.
            </p>

            {/* Highlight Card */}
            <div className="mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-black/35 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                <MessageCircle className="h-6 w-6" />
              </div>

              <h2 className="font-serif text-3xl leading-tight text-white">
                Start with a simple message.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65">
                Tell us what you want to build. We usually respond within 24
                hours with the next best step.
              </p>

              <div className="mt-6 space-y-3">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-white/75" />
                    <p className="text-sm text-white/70">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid gap-3 text-sm text-white/65 sm:grid-cols-2">
                <Link
                  href={`mailto:${RECEIVER_EMAIL}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:bg-white hover:text-black"
                >
                  <Mail className="h-4 w-4" />
                  {RECEIVER_EMAIL}
                </Link>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <MapPin className="h-4 w-4" />
                  Kathmandu, Nepal
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[42px] bg-white/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-black/40 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-8 lg:p-10">
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-8 flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
                      Project Inquiry
                    </p>
                    <h2 className="mt-3 font-serif text-3xl leading-tight text-white md:text-5xl">
                      Tell us about your project
                    </h2>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-black sm:flex">
                    <Send className="h-6 w-6" />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        Name
                      </label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none backdrop-blur-md transition placeholder:text-white/35 focus:border-white/35 focus:bg-white/[0.10]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none backdrop-blur-md transition placeholder:text-white/35 focus:border-white/35 focus:bg-white/[0.10]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Company
                    </label>
                    <input
                      name="company"
                      type="text"
                      placeholder="Company name"
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none backdrop-blur-md transition placeholder:text-white/35 focus:border-white/35 focus:bg-white/[0.10]"
                    />
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-medium text-white/75">
                      Project type
                    </label>

                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                            selectedType === type
                              ? "border-white bg-white text-black"
                              : "border-white/10 bg-white/[0.05] text-white/65 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      required
                      placeholder="Tell us about your project"
                      className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none backdrop-blur-md transition placeholder:text-white/35 focus:border-white/35 focus:bg-white/[0.10]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition duration-300 hover:scale-[1.02]"
                  >
                    Send inquiry
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-xs leading-6 text-white/40">
                    This will open your email app and prepare the message to be
                    sent to Moon Technology.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}