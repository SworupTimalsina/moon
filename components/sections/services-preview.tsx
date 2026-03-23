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
    <section className="bg-[#deecea] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            What we do
          </p>
          <h2 className="font-serif text-4xl leading-none text-slate-950 sm:text-5xl md:text-6xl">
            Services shaped for modern growth
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
            A premium service experience inspired by strategy, speed, design
            clarity, and scalable engineering.
          </p>
        </div>

        <div className="mt-12 rounded-[34px] bg-[#0f1218] p-6 shadow-[0_10px_40px_rgba(16,24,40,0.08)] md:p-10">
          <div className="mx-auto flex w-fit flex-wrap items-center justify-center rounded-full border border-white/10 bg-white/5 p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  activeTab === tab
                    ? "bg-white/10 text-white"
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
                  className="rounded-[28px] border border-white/8 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-600 to-cyan-400 shadow-[0_0_40px_rgba(80,90,255,0.35)]">
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/62">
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