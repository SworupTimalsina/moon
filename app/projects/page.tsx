import Image from "next/image";

const projects = [
  {
    title: "Premium digital platform for a growing modern brand",
    description:
      "Moon Technology helped transform a fragmented digital presence into a polished, high-converting experience with custom design systems, strong product thinking, and scalable frontend architecture.",
    image: "/case-study-1.jpg",
    tags: ["Web Platform", "UI/UX", "Next.js", "Cloud Ready"],
  },
  {
    title: "Brand platform redesign",
    description:
      "A refined marketing website and product-led landing experience built for stronger conversion and premium positioning.",
    image: "/case-study-1.jpg",
    tags: ["Strategy", "UI/UX", "Frontend"],
  },
  {
    title: "Client dashboard experience",
    description:
      "A clean operational dashboard focused on usability, visual clarity, and premium interaction patterns.",
    image: "/case-study-1.jpg",
    tags: ["Dashboard", "Custom Software", "Cloud"],
  },
];

export default function ProjectsPage() {
  return (
    <section className="bg-[#deecea] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Projects
          </p>

          <h1 className="font-serif text-4xl leading-none text-slate-950 sm:text-5xl md:text-6xl">
            Selected work and premium digital case studies
          </h1>

          <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
            A showcase of thoughtful, elevated work Moon Technology is built to
            deliver.
          </p>
        </div>

        <div className="mt-14 grid gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[32px] border border-black/8 bg-white/60 shadow-[0_10px_30px_rgba(11,13,18,0.06)]"
            >
              <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[280px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-7 md:p-10">
                  <h2 className="font-serif text-3xl leading-tight text-slate-950 md:text-4xl">
                    {project.title}
                  </h2>

                  <p className="mt-5 text-base leading-8 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}