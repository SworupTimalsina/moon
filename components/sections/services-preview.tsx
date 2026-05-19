"use client";

import { useState } from "react";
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

const tabs = ["Core Services", "Product & Growth"];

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

export function ServicesPreview() {
  const [activeTab, setActiveTab] = useState("Core Services");

  const visibleServices =
    activeTab === "Core Services" ? services.slice(0, 6) : services.slice(2, 8);

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/services-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark overlays for readability */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.45),rgba(0,0,0,0.78))]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
            What we do
          </p>
          <h2 className="font-serif text-4xl leading-none text-white sm:text-5xl md:text-6xl">
            Services shaped for modern growth
          </h2>
          <p className="mt-5 text-base leading-8 text-white/70 md:text-lg">
            A premium service experience inspired by strategy, speed, design
            clarity, and scalable engineering.
          </p>
        </div>

        <div className="mt-12 rounded-[34px] border border-white/10 bg-black/35 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-md md:p-10">
          <div className="mx-auto flex w-fit flex-wrap items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  activeTab === tab
                    ? "bg-white text-black"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.08)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}