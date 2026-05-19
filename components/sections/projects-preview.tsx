import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "HamroKhata",
    description:
      "A modern business platform focused on digital presence, usability, and clean product experience.",
    link: "https://hamrokhata.com/",
    tags: ["Business Website", "Responsive", "Modern UI"],
  },
  {
    title: "Ruru Pitambari",
    description:
      "A polished brand website designed to present products beautifully with a premium visual identity.",
    link: "https://www.rurupitambari.com/",
    tags: ["Brand Website", "Product Showcase", "Elegant UI"],
  },
  {
    title: "Piro Kitchen",
    description:
      "A food business website built to create strong visual appeal and a smooth browsing experience.",
    link: "https://www.pirokitchen.co.uk/",
    tags: ["Restaurant", "Visual Design", "User Friendly"],
  },
];

export function ProjectsPreview() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/project321.png"
          alt="Projects background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,120,255,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(153,69,255,0.16),transparent_30%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
            Our Projects
          </p>

          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Some of the digital products we have brought to life
          </h2>

          <p className="mt-5 text-base leading-8 text-white/80 md:text-lg">
            A few selected projects that reflect our focus on quality,
            performance, and modern user experience.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => {
            const previewSrc = `/api/project-shot?url=${encodeURIComponent(
              project.link
            )}`;

            return (
              <article
                key={project.title}
                className="group overflow-hidden rounded-[28px] border border-white/12 bg-[rgba(18,22,36,0.82)] shadow-[0_16px_50px_rgba(0,0,0,0.38)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-[rgba(22,26,44,0.88)]"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-black/20">
                    <img
                      src={previewSrc}
                      alt={`${project.title} homepage preview`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020]/70 via-[#0b1020]/20 to-transparent" />
                  </div>

                  <div className="bg-[linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0.015)_100%)] p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-3xl leading-tight text-white">
                        {project.title}
                      </h3>

                      <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-white/75">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:scale-[1.03]"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  );
}