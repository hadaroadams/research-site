"use client";

import {
  Target,
  Eye,
  Globe,
  Award,
  BookOpen,
  Users,
  FlaskConical,
  TrendingUp,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const milestones = [
  {
    year: "2008",
    title: "Founded",
    description:
      "Nexus Institute established in Geneva with a founding team of 12 researchers and seed funding from the European Research Council.",
  },
  {
    year: "2011",
    title: "First Breakthrough",
    description:
      "Published landmark paper on bioengineered carbon capture, cited 800+ times and adopted by UN climate working groups.",
  },
  {
    year: "2014",
    title: "AI Division Launch",
    description:
      "Established dedicated AI research division, recruiting top talent from DeepMind, OpenAI, and leading universities.",
  },
  {
    year: "2017",
    title: "Global Expansion",
    description:
      "Opened satellite research centers in Nairobi, Singapore, and São Paulo, establishing a truly global research footprint.",
  },
  {
    year: "2020",
    title: "COVID Response",
    description:
      "Redirected 40% of health research capacity to COVID-19 — publishing 12 papers in 8 months on diagnostics and treatment protocols.",
  },
  {
    year: "2023",
    title: "100M Grant",
    description:
      "Received the largest single grant in institute history — $100M from the Global Science Foundation for a 10-year research program.",
  },
  {
    year: "2026",
    title: "Today",
    description:
      "340+ researchers, 200+ global partners, 1,240+ publications, and growing — continuing our mission to advance human knowledge.",
  },
];

const values = [
  {
    icon: FlaskConical,
    title: "Scientific Rigor",
    description:
      "We uphold the highest standards of experimental design, statistical analysis, and peer review in all our work.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description:
      "Our research addresses humanity's greatest challenges — from climate change to disease — with measurable real-world outcomes.",
  },
  {
    icon: BookOpen,
    title: "Open Science",
    description:
      "We publish openly, share datasets freely, and build tools the entire scientific community can use and build on.",
  },
  {
    icon: Users,
    title: "Inclusive Excellence",
    description:
      "We recruit talent regardless of geography or background, believing diverse teams produce better science.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Innovation",
    description:
      "We encourage bold ideas, tolerate productive failure, and reward intellectual risk-taking at every level.",
  },
  {
    icon: CheckCircle,
    title: "Research Ethics",
    description:
      "Every project undergoes rigorous ethical review. We will not pursue knowledge that harms people or the planet.",
  },
];

const leadership = [
  {
    name: "Prof. Heinrich Braun",
    role: "President & CEO",
    initials: "HB",
    color: "#2eab5f",
  },
  {
    name: "Dr. Amara Osei",
    role: "Director of Research",
    initials: "AO",
    color: "#22d3ee",
  },
  {
    name: "Dr. Yuki Tanaka",
    role: "Chief Technology Officer",
    initials: "YT",
    color: "#a78bfa",
  },
  {
    name: "Ms. Ingrid Solvang",
    role: "Chief Operations Officer",
    initials: "IS",
    color: "#fbbf24",
  },
  {
    name: "Prof. Lin Chen",
    role: "Head of AI Division",
    initials: "LC",
    color: "#f87171",
  },
  {
    name: "Dr. Sofia Martinez",
    role: "Head of Climate Division",
    initials: "SM",
    color: "#60a5fa",
  },
];

export default function AboutClient() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Page header */}
      <div className="py-12 border-b border-[#1a3d25] mb-16">
        <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
          Who We Are
        </p>
        <div
          className="flex flex-col lg:flex-row lg:items-end
                        justify-between gap-8"
        >
          <h1
            className="font-display font-bold text-5xl lg:text-6xl
                         text-[#e8f5ee] leading-tight max-w-xl"
          >
            Science in <span className="text-[#2eab5f]">Service</span> of
            Humanity
          </h1>
          <p className="text-[#8db99a] text-sm max-w-md leading-relaxed">
            Nexus Institute is an independent scientific research organisation
            dedicated to advancing human knowledge through rigorous research,
            open collaboration, and a commitment to solving the world's hardest
            problems.
          </p>
        </div>
      </div>

      {/* Mission + Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
        {[
          {
            icon: Target,
            label: "Our Mission",
            color: "#2eab5f",
            text: "To accelerate scientific discovery across critical disciplines by building world-class research teams, fostering open collaboration, and ensuring our findings create measurable positive impact for humanity and the planet.",
          },
          {
            icon: Eye,
            label: "Our Vision",
            color: "#22d3ee",
            text: "A world in which scientific knowledge is freely accessible, equitably produced, and systematically applied to eliminate disease, reverse environmental damage, and expand the boundaries of human possibility.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="relative p-8 rounded-2xl border border-[#1a3d25]
                         bg-[#0a1a10] overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at top left,
                                ${item.color}, transparent 60%)`,
                }}
              />
              <div className="relative z-10">
                <div
                  className="w-10 h-10 rounded-xl flex items-center
                             justify-center mb-5"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <p
                  className="font-mono text-xs tracking-[0.2em] uppercase
                             mb-3"
                  style={{ color: item.color }}
                >
                  {item.label}
                </p>
                <p className="text-[#8db99a] leading-relaxed text-sm">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl
                      overflow-hidden border border-[#1a3d25] bg-[#1a3d25] mb-20"
      >
        {[
          { value: "2008", label: "Founded" },
          { value: "340+", label: "Researchers" },
          { value: "1,240+", label: "Publications" },
          { value: "200+", label: "Global Partners" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center gap-1
                       py-8 bg-[#0a1a10] hover:bg-[#0f2318]
                       transition-colors duration-200"
          >
            <span className="font-display font-bold text-3xl text-[#2eab5f]">
              {s.value}
            </span>
            <span
              className="text-[#4d7a5e] text-xs font-mono
                             uppercase tracking-wider"
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Core Values */}
      <div className="mb-20">
        <div className="mb-10">
          <p
            className="font-mono text-[#2eab5f] text-xs tracking-[0.3em]
                        uppercase mb-3"
          >
            What We Stand For
          </p>
          <h2 className="font-display font-bold text-4xl text-[#e8f5ee]">
            Core <span className="text-[#2eab5f]">Values</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group p-6 rounded-2xl border border-[#1a3d25]
                           bg-[#0a1a10] hover:border-[#2eab5f]/30
                           hover:bg-[#0d1f12] transition-all duration-200"
              >
                <div
                  className="w-9 h-9 rounded-lg bg-[#2eab5f]/10
                               flex items-center justify-center mb-4"
                >
                  <Icon className="w-4 h-4 text-[#2eab5f]" />
                </div>
                <h3
                  className="font-display font-semibold text-[#e8f5ee]
                               text-base mb-2 group-hover:text-white
                               transition-colors"
                >
                  {v.title}
                </h3>
                <p
                  className="text-[#4d7a5e] text-xs leading-relaxed
                              group-hover:text-[#8db99a] transition-colors"
                >
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-20">
        <div className="mb-10">
          <p
            className="font-mono text-[#2eab5f] text-xs tracking-[0.3em]
                        uppercase mb-3"
          >
            Our Journey
          </p>
          <h2 className="font-display font-bold text-4xl text-[#e8f5ee]">
            History &amp; <span className="text-[#2eab5f]">Milestones</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-[88px] top-0 bottom-0 w-px
                          bg-[#1a3d25] hidden md:block"
          />

          <div className="flex flex-col gap-6">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-8 items-start">
                {/* Year */}
                <div className="shrink-0 w-16 text-right hidden md:block">
                  <span className="font-mono font-bold text-sm text-[#2eab5f]">
                    {m.year}
                  </span>
                </div>

                {/* Dot */}
                <div
                  className="relative shrink-0 hidden md:flex
                               items-center justify-center"
                >
                  <div
                    className={`w-3 h-3 rounded-full border-2 z-10
                                   ${
                                     i === milestones.length - 1
                                       ? "bg-[#2eab5f] border-[#2eab5f]"
                                       : "bg-[#050f0a] border-[#1a3d25]"
                                   }`}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="md:hidden font-mono text-xs
                                     text-[#2eab5f] font-bold"
                    >
                      {m.year}
                    </span>
                    <h3
                      className="font-display font-semibold text-[#e8f5ee]
                                   text-base"
                    >
                      {m.title}
                    </h3>
                  </div>
                  <p className="text-[#4d7a5e] text-sm leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="mb-20">
        <div className="mb-10">
          <p
            className="font-mono text-[#2eab5f] text-xs tracking-[0.3em]
                        uppercase mb-3"
          >
            Leadership
          </p>
          <h2 className="font-display font-bold text-4xl text-[#e8f5ee]">
            Executive <span className="text-[#2eab5f]">Team</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {leadership.map((person) => (
            <div
              key={person.name}
              className="group flex flex-col items-center text-center
                         p-5 rounded-2xl border border-[#1a3d25]
                         bg-[#0a1a10] hover:border-[#2eab5f]/30
                         hover:bg-[#0d1f12] transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center
                           justify-center font-display font-bold text-base mb-3
                           border-2"
                style={{
                  backgroundColor: `${person.color}20`,
                  color: person.color,
                  borderColor: `${person.color}30`,
                }}
              >
                {person.initials}
              </div>
              <h4
                className="font-display font-semibold text-[#e8f5ee]
                             text-xs leading-snug mb-1 group-hover:text-white
                             transition-colors"
              >
                {person.name}
              </h4>
              <p className="text-[#4d7a5e] text-[10px] font-mono leading-snug">
                {person.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        className="relative rounded-2xl border border-[#1a3d25]
                      bg-[#0a1a10] p-10 overflow-hidden text-center"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2
                          -translate-y-1/2 w-[400px] h-[200px] rounded-full
                          bg-[#2eab5f]/8 blur-[80px]"
          />
        </div>
        <div className="relative z-10">
          <p
            className="font-mono text-[#2eab5f] text-xs tracking-[0.3em]
                        uppercase mb-4"
          >
            Join Us
          </p>
          <h2 className="font-display font-bold text-3xl text-[#e8f5ee] mb-4">
            Work at the Frontier of Science
          </h2>
          <p
            className="text-[#8db99a] text-sm max-w-lg mx-auto
                        leading-relaxed mb-8"
          >
            We are always looking for brilliant, driven researchers to join our
            team. Explore open positions or reach out directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                         font-semibold gap-2"
              asChild
            >
              <Link href="/careers">
                View Open Positions
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-[#1a3d25] text-[#8db99a]
                         hover:bg-[#0a1a10] hover:text-[#e8f5ee]"
              asChild
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
