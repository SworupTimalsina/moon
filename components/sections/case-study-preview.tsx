import Image from "next/image";
import Link from "next/link";

export function CaseStudyPreview() {
  return (
    <section className="bg-[#f5f5f3] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            Case studies
          </p>
          <h2 className="font-serif text-4xl leading-none text-black sm:text-5xl md:text-6xl">
            Real results, refined digital stories
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative overflow-hidden rounded-[32px] shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
            <Image
              src="/case-study-1.jpg"
              alt="Moon Technology featured project"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="lg:pl-8">
            <h3 className="font-serif text-4xl leading-tight text-black md:text-5xl">
              Premium digital platform for a growing modern brand
            </h3>

            <p className="mt-6 max-w-xl text-base leading-8 text-black/65">
              Moon Technology helped transform a fragmented digital presence into
              a polished, high-converting experience with custom design systems,
              strong product thinking, and scalable frontend architecture.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Web Platform", "UI/UX", "Next.js", "Cloud Ready"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-black/65"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/projects"
              className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Read full case study
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}