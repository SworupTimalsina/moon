import {
  AppWindow,
  Smartphone,
  Palette,
  Code2,
  Cloud,
  BriefcaseBusiness,
  Wrench,
  MonitorSmartphone,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "Modern responsive websites and platforms engineered for performance, scalability, and conversion.",
    icon: AppWindow,
  },
  {
    title: "Mobile App Development",
    description:
      "Elegant app experiences for startups, businesses, and digital-first products.",
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    description:
      "Clear product thinking, polished interface systems, and user journeys that build trust fast.",
    icon: Palette,
  },
  {
    title: "Custom Software Development",
    description:
      "Tailored systems, dashboards, portals, and workflow tools built around your exact business needs.",
    icon: Code2,
  },
  {
    title: "Cloud Solutions",
    description:
      "Scalable infrastructure, deployment strategy, and architecture support for modern digital products.",
    icon: Cloud,
  },
  {
    title: "Software Consulting",
    description:
      "Technical strategy, product direction, and implementation guidance for teams building with ambition.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Maintenance & Support",
    description:
      "Ongoing updates, bug fixing, optimization, and support to keep systems smooth and secure.",
    icon: Wrench,
  },
  {
    title: "Cross-Platform Experiences",
    description:
      "Connected experiences across web, mobile, dashboards, and branded customer touchpoints.",
    icon: MonitorSmartphone,
  },
];

export default function ServicesPage() {
  return (
    <section className="bg-[#f5f5f3] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            Services
          </p>

          <h1 className="font-serif text-4xl leading-none text-black sm:text-5xl md:text-6xl">
            Digital services built with elegance and precision
          </h1>

          <p className="mt-5 text-base leading-8 text-black/65 md:text-lg">
            Everything you need to launch, improve, and scale your digital
            presence with confidence.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="rounded-[28px] border border-black/10 bg-white/75 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-sm"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-2xl font-semibold text-black">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-black/65">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}