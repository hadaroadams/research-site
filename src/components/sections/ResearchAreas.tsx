"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Brain,
  Dna,
  Wind,
  Heart,
  BarChart3,
  Bot,
  Leaf,
  Cpu,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const areas = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    slug: "ai",
    description:
      "Machine learning, neural architectures, and cognitive computing systems that redefine what machines can understand and create.",
    projects: 14,
    publications: 89,
    color: "#22d3ee",
    tag: "Active",
  },
  {
    icon: Dna,
    title: "Biotechnology",
    slug: "biotech",
    description:
      "Genetic engineering, synthetic biology, and biopharmaceutical research driving breakthroughs in medicine and agriculture.",
    projects: 11,
    publications: 124,
    color: "#2eab5f",
    tag: "Active",
  },
  {
    icon: Wind,
    title: "Climate Science",
    slug: "climate",
    description:
      "Atmospheric modeling, carbon systems, and climate change mitigation strategies built on decades of environmental data.",
    projects: 9,
    publications: 76,
    color: "#60a5fa",
    tag: "Active",
  },
  {
    icon: Heart,
    title: "Health Research",
    slug: "health",
    description:
      "Epidemiology, drug discovery, and precision medicine innovations that improve and extend human life globally.",
    projects: 16,
    publications: 201,
    color: "#f87171",
    tag: "Active",
  },
  {
    icon: BarChart3,
    title: "Data Science",
    slug: "data",
    description:
      "Big data analytics, statistical modeling, and predictive systems that turn raw information into actionable insight.",
    projects: 8,
    publications: 63,
    color: "#a78bfa",
    tag: "Active",
  },
  {
    icon: Bot,
    title: "Robotics",
    slug: "robotics",
    description:
      "Autonomous systems, human-robot interaction, and industrial automation pushing the frontier of physical intelligence.",
    projects: 7,
    publications: 48,
    color: "#fb923c",
    tag: "Active",
  },
  {
    icon: Leaf,
    title: "Environmental Research",
    slug: "environment",
    description:
      "Ecosystem analysis, biodiversity preservation, and sustainable resource management for a thriving planet.",
    projects: 10,
    publications: 57,
    color: "#86efac",
    tag: "Active",
  },
  {
    icon: Cpu,
    title: "Engineering & Innovation",
    slug: "engineering",
    description:
      "Advanced materials, quantum engineering, and next-generation infrastructure that powers civilizational progress.",
    projects: 12,
    publications: 94,
    color: "#fbbf24",
    tag: "Active",
  },
];

export default function ResearchAreas() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 px-6 bg-[#050f0a] overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              #2eab5f 0px, #2eab5f 1px,
              transparent 1px, transparent 60px
            ), repeating-linear-gradient(
              90deg,
              #2eab5f 0px, #2eab5f 1px,
              transparent 1px, transparent 60px
            )`,
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2
                        w-[800px] h-[400px] rounded-full
                        bg-[#2eab5f]/5 blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
              What We Study
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#e8f5ee] leading-tight">
              Research <br className="hidden sm:block" />
              <span className="text-[#2eab5f]">Areas</span>
            </h2>
          </div>
          <p className="text-[#8db99a] max-w-md leading-relaxed text-sm">
            Eight core disciplines driving our scientific agenda — each
            supported by dedicated teams, world-class labs, and a commitment to
            publishing open, reproducible science.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, i) => (
            <ResearchCard key={area.slug} area={area} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/research"
            className="group flex items-center gap-2 text-sm text-[#4d7a5e]
                       hover:text-[#2eab5f] transition-colors duration-200 font-mono"
          >
            View all research programs
            <ArrowUpRight
              className="w-4 h-4 group-hover:translate-x-0.5
                                     group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ResearchCard({
  area,
  index,
}: {
  area: (typeof areas)[0];
  index: number;
}) {
  const Icon = area.icon;

  return (
    <Link
      href={`/research/${area.slug}`}
      className="group relative flex flex-col p-6 rounded-2xl
                 bg-[#0a1a10] border border-[#1a3d25]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-300 hover:-translate-y-1
                 hover:shadow-xl hover:shadow-[#2eab5f]/10
                 overflow-hidden"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100
                   transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${area.color}08 0%, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4
                   transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${area.color}15` }}
      >
        <Icon className="w-5 h-5" style={{ color: area.color }} />
      </div>

      {/* Title */}
      <h3
        className="font-display font-semibold text-[#e8f5ee] text-base mb-2
                     leading-snug group-hover:text-white transition-colors"
      >
        {area.title}
      </h3>

      {/* Description */}
      <p
        className="text-[#4d7a5e] text-xs leading-relaxed mb-5 flex-1
                    group-hover:text-[#8db99a] transition-colors duration-300"
      >
        {area.description}
      </p>

      {/* Footer stats */}
      <div className="flex items-center justify-between pt-4 border-t border-[#1a3d25]">
        <div className="flex gap-4">
          <div>
            <p className="text-[#e8f5ee] text-sm font-semibold font-display">
              {area.projects}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono uppercase tracking-wider">
              Projects
            </p>
          </div>
          <div>
            <p className="text-[#e8f5ee] text-sm font-semibold font-display">
              {area.publications}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono uppercase tracking-wider">
              Papers
            </p>
          </div>
        </div>
        <ArrowUpRight
          className="w-4 h-4 text-[#1a3d25] group-hover:text-[#2eab5f]
                     group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                     transition-all duration-200"
        />
      </div>
    </Link>
  );
}
