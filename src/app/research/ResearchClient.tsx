"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Brain,
  Dna,
  Wind,
  Heart,
  BarChart3,
  Bot,
  Leaf,
  Cpu,
  ArrowUpRight,
  Users,
  FileText,
  FlaskConical,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const areas = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    slug: "ai",
    color: "#22d3ee",
    tagline: "Teaching machines to think, reason, and discover.",
    description:
      "Our AI division explores the theoretical and applied frontiers of machine intelligence — from neural scaling laws and large language models to AI-assisted scientific discovery across every discipline we work in.",
    objectives: [
      "Develop next-generation neural architectures",
      "Apply AI to accelerate scientific discovery",
      "Research AI safety, alignment, and interpretability",
      "Build open-source ML tooling for research",
    ],
    projects: 14,
    publications: 89,
    researchers: 28,
    tags: [
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Reinforcement Learning",
      "AI Safety",
    ],
    activeProjects: [
      { name: "BioFormer — Protein Structure Prediction", status: "Active" },
      { name: "ClimateNet — Neural Climate Modeling", status: "Active" },
      { name: "SciAgent — Autonomous Research Assistant", status: "Active" },
    ],
  },
  {
    icon: Dna,
    title: "Biotechnology",
    slug: "biotech",
    color: "#2eab5f",
    tagline: "Rewriting biology to heal, feed, and sustain life.",
    description:
      "From CRISPR-based therapeutics to synthetic biology and biopharmaceutical innovation, our biotech division works at the intersection of molecular biology, genomics, and engineering to solve humanity's greatest health and agricultural challenges.",
    objectives: [
      "Develop CRISPR-based disease treatments",
      "Engineer synthetic organisms for industrial use",
      "Advance biopharmaceutical drug pipelines",
      "Research sustainable bio-based materials",
    ],
    projects: 11,
    publications: 124,
    researchers: 34,
    tags: [
      "CRISPR",
      "Genomics",
      "Synthetic Biology",
      "Gene Therapy",
      "Bioinformatics",
    ],
    activeProjects: [
      {
        name: "TropicCure — Tropical Disease CRISPR Therapy",
        status: "Active",
      },
      { name: "AlgaeFuel — Bioengineered Carbon Capture", status: "Active" },
      { name: "ProteinDB — Open Protein Structure Database", status: "Active" },
    ],
  },
  {
    icon: Wind,
    title: "Climate Science",
    slug: "climate",
    color: "#60a5fa",
    tagline: "Understanding Earth's systems to protect our future.",
    description:
      "Our climate science team combines atmospheric physics, oceanography, and computational modeling to deliver high-resolution climate projections and actionable mitigation strategies for policymakers, governments, and industry.",
    objectives: [
      "Build ultra-high-resolution climate models",
      "Study carbon cycle feedbacks and tipping points",
      "Evaluate large-scale geoengineering approaches",
      "Deliver policy-relevant climate risk assessments",
    ],
    projects: 9,
    publications: 76,
    researchers: 22,
    tags: [
      "Atmospheric Modeling",
      "Carbon Systems",
      "Oceanography",
      "Climate Policy",
      "Remote Sensing",
    ],
    activeProjects: [
      { name: "EarthSim — 1km Resolution Climate Model", status: "Active" },
      { name: "OceanCO2 — Deep Sea Carbon Monitoring", status: "Active" },
      { name: "IceWatch — Polar Ice Sheet Analysis", status: "Active" },
    ],
  },
  {
    icon: Heart,
    title: "Health Research",
    slug: "health",
    color: "#f87171",
    tagline: "Precision medicine for a healthier world.",
    description:
      "Combining epidemiology, drug discovery, data science, and clinical research, our health division pursues treatments and systems that extend and improve human life — with a focus on diseases disproportionately affecting low-income populations.",
    objectives: [
      "Accelerate drug discovery with AI and quantum computing",
      "Build privacy-preserving health data infrastructure",
      "Study disease epidemiology in underserved regions",
      "Develop precision medicine frameworks",
    ],
    projects: 16,
    publications: 201,
    researchers: 41,
    tags: [
      "Epidemiology",
      "Drug Discovery",
      "Precision Medicine",
      "Health Data",
      "Clinical Trials",
    ],
    activeProjects: [
      {
        name: "QuantumDrug — Quantum-Enhanced Drug Discovery",
        status: "Active",
      },
      { name: "FedHealth — Federated Health Data Platform", status: "Active" },
      { name: "MalariaAI — AI Malaria Diagnosis System", status: "Active" },
    ],
  },
  {
    icon: BarChart3,
    title: "Data Science",
    slug: "data",
    color: "#a78bfa",
    tagline: "Turning data into knowledge, knowledge into action.",
    description:
      "Our data science team builds the statistical, computational, and analytical infrastructure that powers research across all our divisions — from large-scale data pipelines to novel statistical methods and open datasets.",
    objectives: [
      "Develop new statistical modeling approaches",
      "Build open scientific datasets and benchmarks",
      "Create data infrastructure for cross-division research",
      "Research causal inference and uncertainty quantification",
    ],
    projects: 8,
    publications: 63,
    researchers: 19,
    tags: [
      "Statistical Modeling",
      "Causal Inference",
      "Big Data",
      "Visualization",
      "Benchmarking",
    ],
    activeProjects: [
      { name: "SciData — Open Scientific Dataset Platform", status: "Active" },
      { name: "CausalML — Causal Inference Toolkit", status: "Active" },
      { name: "VizSci — Scientific Visualization Engine", status: "Active" },
    ],
  },
  {
    icon: Bot,
    title: "Robotics",
    slug: "robotics",
    color: "#fb923c",
    tagline: "Building machines that operate where humans cannot.",
    description:
      "From deep-sea exploration vehicles to surgical robots and autonomous drones, our robotics division designs systems that extend human reach into extreme, hazardous, and inaccessible environments.",
    objectives: [
      "Design autonomous systems for extreme environments",
      "Research human-robot interaction and collaboration",
      "Develop soft robotics for medical applications",
      "Build next-generation robotic locomotion systems",
    ],
    projects: 7,
    publications: 48,
    researchers: 16,
    tags: [
      "Autonomous Systems",
      "HRI",
      "Soft Robotics",
      "Deep Sea",
      "Surgical Robotics",
    ],
    activeProjects: [
      { name: "NAUTILUS — Deep Sea Autonomous Vehicle", status: "Active" },
      { name: "SoftHand — Dexterous Surgical Robot Hand", status: "Active" },
      { name: "SwarmBot — Multi-Agent Drone Systems", status: "Active" },
    ],
  },
  {
    icon: Leaf,
    title: "Environmental Research",
    slug: "environment",
    color: "#86efac",
    tagline: "Science in service of a thriving planet.",
    description:
      "Our environmental team studies ecosystems, biodiversity, and natural resource systems — providing the scientific foundation for conservation policy, sustainable development, and ecological restoration worldwide.",
    objectives: [
      "Monitor and model global biodiversity trends",
      "Study ecosystem services and their economic value",
      "Research sustainable land and ocean management",
      "Support evidence-based conservation policy",
    ],
    projects: 10,
    publications: 57,
    researchers: 21,
    tags: [
      "Biodiversity",
      "Ecosystem Services",
      "Conservation",
      "Sustainability",
      "Remote Sensing",
    ],
    activeProjects: [
      { name: "BioIndex — Global Biodiversity Monitoring", status: "Active" },
      { name: "CoralWatch — Reef Restoration Science", status: "Active" },
      { name: "ForestAI — Deforestation Detection System", status: "Active" },
    ],
  },
  {
    icon: Cpu,
    title: "Engineering & Innovation",
    slug: "engineering",
    color: "#fbbf24",
    tagline: "Building the infrastructure of tomorrow.",
    description:
      "Advanced materials, quantum systems, photonics, and next-generation computing infrastructure — our engineering division creates the physical and computational foundations that all scientific progress depends on.",
    objectives: [
      "Develop novel advanced materials and composites",
      "Research quantum computing hardware and algorithms",
      "Build next-generation photonic systems",
      "Create open engineering standards and frameworks",
    ],
    projects: 12,
    publications: 94,
    researchers: 27,
    tags: [
      "Advanced Materials",
      "Quantum Computing",
      "Photonics",
      "Nanotechnology",
      "Systems Engineering",
    ],
    activeProjects: [
      { name: "QuantumLab — Quantum Hardware Research", status: "Active" },
      { name: "MetaMat — Metamaterials for Energy Capture", status: "Active" },
      { name: "PhotonCore — Integrated Photonic Chips", status: "Active" },
    ],
  },
];

export default function ResearchClient() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activeArea = areas.find((a) => a.slug === activeSlug) ?? null;

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Page header */}
      <div className="py-12 border-b border-[#1a3d25] mb-12">
        <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
          What We Study
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-display font-bold text-5xl text-[#e8f5ee] leading-tight">
            Research <span className="text-[#2eab5f]">Areas</span>
          </h1>
          <p className="text-[#8db99a] text-sm max-w-md leading-relaxed">
            Eight core scientific disciplines — each with dedicated teams,
            active projects, and a commitment to open, reproducible science.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left — area list */}
        <div className="lg:w-80 shrink-0 flex flex-col gap-2">
          {areas.map((area) => {
            const Icon = area.icon;
            const isActive = activeSlug === area.slug;
            return (
              <button
                key={area.slug}
                onClick={() => setActiveSlug(isActive ? null : area.slug)}
                className={`group flex items-center gap-3 px-4 py-3.5
                            rounded-xl border text-left
                            transition-all duration-200
                            ${
                              isActive
                                ? "border-[#2eab5f]/40 bg-[#0f2318]"
                                : "border-[#1a3d25] bg-[#0a1a10] hover:bg-[#0d1f12] hover:border-[#2eab5f]/20"
                            }`}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${area.color}15` }}
                >
                  <Icon className="w-4 h-4" style={{ color: area.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium transition-colors
                                 ${isActive ? "text-[#e8f5ee]" : "text-[#8db99a] group-hover:text-[#e8f5ee]"}`}
                  >
                    {area.title}
                  </p>
                  <p className="text-[#4d7a5e] text-xs font-mono">
                    {area.publications} papers · {area.projects} projects
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-all duration-200
                               ${
                                 isActive
                                   ? "text-[#2eab5f] rotate-90"
                                   : "text-[#1a3d25] group-hover:text-[#4d7a5e]"
                               }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right — detail panel */}
        <div className="flex-1">
          {activeArea ? <DetailPanel area={activeArea} /> : <EmptyState />}
        </div>
      </div>
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────
function DetailPanel({ area }: { area: (typeof areas)[0] }) {
  const Icon = area.icon;

  return (
    <div className="rounded-2xl border border-[#1a3d25] bg-[#0a1a10] overflow-hidden">
      {/* Header */}
      <div className="relative px-8 py-8 border-b border-[#1a3d25] overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background: `radial-gradient(circle at top left, ${area.color}, transparent 60%)`,
          }}
        />
        <div className="relative z-10 flex items-start gap-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${area.color}20` }}
          >
            <Icon className="w-6 h-6" style={{ color: area.color }} />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-[#e8f5ee] mb-1">
              {area.title}
            </h2>
            <p className="font-mono text-sm" style={{ color: area.color }}>
              {area.tagline}
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative z-10 grid grid-cols-3 gap-4 mt-6">
          {[
            { icon: FileText, value: area.publications, label: "Publications" },
            { icon: FlaskConical, value: area.projects, label: "Projects" },
            { icon: Users, value: area.researchers, label: "Researchers" },
          ].map(({ icon: StatIcon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                         bg-[#050f0a]/60 border border-[#1a3d25]"
            >
              <StatIcon className="w-3.5 h-3.5 text-[#2eab5f]" />
              <div>
                <p className="font-display font-bold text-base text-[#e8f5ee]">
                  {value}
                </p>
                <p className="text-[#4d7a5e] text-[10px] font-mono uppercase">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="px-8 py-6 flex flex-col gap-7">
        {/* Description */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-3"
          >
            Overview
          </p>
          <p className="text-[#8db99a] text-sm leading-relaxed">
            {area.description}
          </p>
        </div>

        {/* Objectives */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-3"
          >
            Research Objectives
          </p>
          <ul className="flex flex-col gap-2">
            {area.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: area.color }}
                />
                <span className="text-[#8db99a] text-sm">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Active projects */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-3"
          >
            Active Projects
          </p>
          <div className="flex flex-col gap-2">
            {area.activeProjects.map((proj) => (
              <div
                key={proj.name}
                className="flex items-center justify-between px-4 py-3
                           rounded-xl border border-[#1a3d25] bg-[#080d0a]
                           hover:border-[#2eab5f]/30 hover:bg-[#0d1f12]
                           transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: area.color }}
                  />
                  <span
                    className="text-[#8db99a] text-sm group-hover:text-[#e8f5ee]
                                   transition-colors"
                  >
                    {proj.name}
                  </span>
                </div>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
                  style={{
                    color: area.color,
                    borderColor: `${area.color}30`,
                    backgroundColor: `${area.color}10`,
                  }}
                >
                  {proj.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-3"
          >
            Research Topics
          </p>
          <div className="flex flex-wrap gap-2">
            {area.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-[#1a3d25] text-[#4d7a5e] text-xs
                           hover:border-[#2eab5f]/30 hover:text-[#8db99a]
                           transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-3 pt-2">
          <Button
            className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                       font-semibold gap-2"
            asChild
          >
            <Link href={`/research/${area.slug}`}>
              Explore {area.title}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button
            variant="outline"
            className="border-[#1a3d25] text-[#8db99a]
                       hover:bg-[#0a1a10] hover:text-[#e8f5ee] gap-2"
            asChild
          >
            <Link href={`/publications?tag=${area.slug}`}>
              View Publications
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div
      className="h-full min-h-[400px] rounded-2xl border border-[#1a3d25]
                    border-dashed bg-[#0a1a10]/50 flex flex-col items-center
                    justify-center gap-4 text-center px-8"
    >
      <div
        className="w-12 h-12 rounded-xl border border-[#1a3d25]
                      bg-[#0d2116] flex items-center justify-center"
      >
        <FlaskConical className="w-5 h-5 text-[#2eab5f]" />
      </div>
      <div>
        <p className="text-[#8db99a] text-sm font-medium mb-1">
          Select a research area
        </p>
        <p className="text-[#4d7a5e] text-xs">
          Click any area on the left to explore its projects, objectives, and
          publications.
        </p>
      </div>
    </div>
  );
}
