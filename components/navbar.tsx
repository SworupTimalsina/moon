"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MoonStar, X } from "lucide-react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 rounded-full border border-white/15 bg-white/8 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/75 shadow-[0_0_24px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              <MoonStar className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">
              Moon Technology
            </span>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/6 px-2 py-2 backdrop-blur-xl md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-5 py-2 text-sm text-white/70 transition hover:bg-white/12 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-black/80 px-5 py-3 text-sm font-medium text-white transition hover:bg-black"
            >
              Start a project
            </Link>
          </div>

          <button
            className="inline-flex rounded-full border border-white/15 bg-white/8 p-2 text-white backdrop-blur-xl md:hidden"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="pt-3 md:hidden">
            <div className="rounded-[28px] border border-white/15 bg-black/45 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur-2xl">
              <div className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
                  onClick={() => setOpen(false)}
                >
                  Start a project
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}