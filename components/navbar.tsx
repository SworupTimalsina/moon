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
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 rounded-full border border-black/10 bg-white/60 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-600 to-cyan-400 shadow-[0_0_40px_rgba(80,90,255,0.35)]">
              <MoonStar className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-950">
              Moon Technology
            </span>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-black/10 bg-white/50 px-2 py-2 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-5 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-500 via-blue-600 to-cyan-400 px-5 py-3 text-sm font-medium text-white shadow-[0_0_40px_rgba(80,90,255,0.28)] transition hover:scale-[1.02]"
            >
              Start a project
            </Link>
          </div>

          <button
            className="inline-flex rounded-full border border-black/10 p-2 md:hidden"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="pt-3 md:hidden">
            <div className="rounded-[28px] border border-black/10 bg-white/80 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl">
              <div className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-sm text-slate-600 transition hover:bg-white hover:text-slate-950"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-blue-600 to-cyan-400 px-5 py-3 text-sm font-medium text-white"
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