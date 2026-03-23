import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-black/8 bg-[#e5f1f0]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-3xl text-slate-950">
              Moon Technology
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Premium digital experiences for ambitious brands, startups, and
              modern businesses.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Navigation
            </h4>

            <div className="mt-4 flex flex-col gap-3 text-sm">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-slate-700 transition hover:opacity-70"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Contact
            </h4>

            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>hello@moontechnology.com</p>
              <p>Kathmandu, Nepal</p>
              <p>Available for premium digital projects worldwide</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-black/8 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Moon Technology. All rights reserved.
        </div>
      </div>
    </footer>
  );
}