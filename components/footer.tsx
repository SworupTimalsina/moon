import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  ArrowUp,
} from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Consulting",
  "Cloud Solutions",
  "Support",
];

const socialLinks = [
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://twitter.com", label: "Twitter", icon: Twitter },
  { href: "https://www.instagram.com", label: "Instagram", icon: Instagram },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/hero-tech-bg1.png"
          alt="Moon Technology footer background"
          fill
          sizes="100vw"
          className="h-full w-full object-cover object-center opacity-20"
        />

        <div className="absolute inset-0 bg-black/72" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_34%),linear-gradient(to_bottom,rgba(0,0,0,0.50),rgba(0,0,0,0.96))]" />
      </div>

      {/* Soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-white/10 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.75fr_0.9fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                <Image
                  src="/starmoon.png"
                  alt="Moon Technology logo"
                  width={42}
                  height={42}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white">
                Moon Technology
              </h3>
            </Link>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
              We build modern, scalable, and innovative digital solutions. From
              web applications to mobile apps, we help businesses transform
              their ideas into successful digital products.
            </p>

            <div className="mt-8 space-y-4 text-base text-white/70">
              <Link
                href="mailto:moontechnology.np@gmail.com"
                className="flex w-fit items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-5 w-5 text-white/55" />
                moontechnology.np@gmail.com
              </Link>

              <Link
                href="tel:+9779808100067"
                className="flex w-fit items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-5 w-5 text-white/55" />
                (+977 9808100067)
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white">Quick Links</h4>

            <div className="mt-6 flex flex-col gap-4 text-base">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-white/70 transition hover:translate-x-1 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-bold text-white">Services</h4>

            <div className="mt-6 flex flex-col gap-4 text-base text-white/70">
              {services.map((item) => (
                <p key={item} className="transition hover:text-white">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Bottom */}
        <div className="pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-white/55">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-white">Moon Technology</span>.
              All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white/75 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white hover:text-black"
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}

              <Link
                href="#"
                aria-label="Back to top"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black transition hover:-translate-y-1 hover:scale-105"
              >
                <ArrowUp className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}