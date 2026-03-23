export default function ContactPage() {
  return (
    <section className="bg-[#deecea] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              Contact
            </p>

            <h1 className="font-serif text-5xl leading-none text-slate-950 md:text-6xl">
              Let’s start your next premium digital project
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              Tell us what you are building, what stage you are in, and how Moon
              Technology can help.
            </p>

            <div className="mt-10 space-y-4 text-sm text-slate-600">
              <p>hello@moontechnology.com</p>
              <p>Kathmandu, Nepal</p>
              <p>Available worldwide for selected projects</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-black/8 bg-white/55 p-6 shadow-[0_10px_30px_rgba(11,13,18,0.06)] backdrop-blur-sm md:p-8">
            <form className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-900">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-900">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-900">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Company name"
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-900">
                  Message
                </label>
                <textarea
                  rows={6}
                  placeholder="Tell us about your project"
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-fit rounded-full bg-gradient-to-r from-violet-500 via-blue-600 to-cyan-400 px-6 py-3 text-sm font-medium text-white shadow-[0_0_40px_rgba(80,90,255,0.35)] transition hover:scale-[1.02]"
              >
                Send inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}