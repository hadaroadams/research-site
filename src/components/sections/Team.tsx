"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const team = [
  {
    name: "Dr. Amara Osei",
    role: "Director of Research",
    area: "Biotechnology",
    bio: "Pioneer in CRISPR-based therapeutic development with 20+ years of fieldwork across sub-Saharan Africa and Europe.",
    publications: 47,
    projects: 8,
    initials: "AO",
    color: "#2eab5f",
    linkedin: "#",
    email: "a.osei@nexusinstitute.org",
    scholar: "#",
    tags: ["CRISPR", "Gene Therapy", "Tropical Disease"],
  },
  {
    name: "Prof. Lin Chen",
    role: "Lead AI Scientist",
    area: "Artificial Intelligence",
    bio: "Specializes in neural scaling laws, large language model architectures, and AI applications in scientific discovery.",
    publications: 63,
    projects: 11,
    initials: "LC",
    color: "#22d3ee",
    linkedin: "#",
    email: "l.chen@nexusinstitute.org",
    scholar: "#",
    tags: ["Deep Learning", "NLP", "Neural Scaling"],
  },
  {
    name: "Dr. Sofia Martinez",
    role: "Head of Climate Division",
    area: "Climate Science",
    bio: "Leads atmospheric modeling initiatives and carbon sequestration research with global policy impact.",
    publications: 38,
    projects: 6,
    initials: "SM",
    color: "#60a5fa",
    linkedin: "#",
    email: "s.martinez@nexusinstitute.org",
    scholar: "#",
    tags: ["Atmospheric Modeling", "Carbon Systems", "Climate Policy"],
  },
  {
    name: "Dr. James Adeyemi",
    role: "Senior Research Fellow",
    area: "Health Research",
    bio: "Epidemiologist focused on precision medicine and federated learning frameworks for privacy-preserving health systems.",
    publications: 29,
    projects: 7,
    initials: "JA",
    color: "#f87171",
    linkedin: "#",
    email: "j.adeyemi@nexusinstitute.org",
    scholar: "#",
    tags: ["Epidemiology", "Precision Medicine", "Health Data"],
  },
  {
    name: "Dr. Sung-min Park",
    role: "Principal Scientist",
    area: "Data Science",
    bio: "Expert in large-scale statistical modeling and predictive systems applied to biological and environmental datasets.",
    publications: 41,
    projects: 9,
    initials: "SP",
    color: "#a78bfa",
    linkedin: "#",
    email: "s.park@nexusinstitute.org",
    scholar: "#",
    tags: ["Statistical Modeling", "Bioinformatics", "Predictive Systems"],
  },
  {
    name: "Dr. Nadia Kovač",
    role: "Robotics Research Lead",
    area: "Robotics",
    bio: "Designs autonomous systems for extreme environments — from deep-sea exploration to planetary surface navigation.",
    publications: 22,
    projects: 5,
    initials: "NK",
    color: "#fb923c",
    linkedin: "#",
    email: "n.kovac@nexusinstitute.org",
    scholar: "#",
    tags: ["Autonomous Systems", "HRI", "Deep Sea"],
  },
];

export default function Team() {
  return (
    <section className="relative py-28 px-6 bg-[#050f0a] overflow-hidden">
      {/* Top border glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
                      w-[600px] h-px bg-gradient-to-r
                      from-transparent via-[#2eab5f]/40 to-transparent"
      />

      {/* BG glow */}
      <div
        className="absolute top-40 left-0
                      w-[500px] h-[500px] rounded-full
                      bg-[#2eab5f]/4 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end
                        justify-between gap-6 mb-16"
        >
          <div>
            <p
              className="font-mono text-[#2eab5f] text-xs
                          tracking-[0.3em] uppercase mb-4"
            >
              The People
            </p>
            <h2
              className="font-display font-bold text-4xl sm:text-5xl
                           text-[#e8f5ee] leading-tight"
            >
              Our <span className="text-[#2eab5f]">Scientists</span>
            </h2>
          </div>
          <p className="text-[#8db99a] max-w-md leading-relaxed text-sm">
            World-class researchers united by curiosity, rigour, and the belief
            that science — done well — changes everything.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/team"
            className="group flex items-center gap-2 text-sm text-[#4d7a5e]
                       hover:text-[#2eab5f] transition-colors duration-200 font-mono"
          >
            Meet the full team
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

function TeamCard({
  member,
  index,
}: {
  member: (typeof team)[0];
  index: number;
}) {
  return (
    <div
      className="group relative flex flex-col p-6 rounded-2xl
                 bg-[#0a1a10] border border-[#1a3d25]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-300 hover:-translate-y-1
                 hover:shadow-xl hover:shadow-[#2eab5f]/8 overflow-hidden"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Hover top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px
                   bg-gradient-to-r from-transparent to-transparent
                   group-hover:via-[#2eab5f]/50
                   transition-all duration-500"
        style={{
          backgroundImage: `linear-gradient(to right, transparent, ${member.color}60, transparent)`,
          opacity: 0,
        }}
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-16 h-16 rounded-bl-[40px] opacity-0
                   group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top right, ${member.color}15, transparent 70%)`,
        }}
      />

      {/* Avatar + role */}
      <div className="flex items-start gap-4 mb-5">
        <Avatar
          className="w-12 h-12 rounded-xl border-2 shrink-0"
          style={{ borderColor: `${member.color}40` }}
        >
          <AvatarFallback
            className="rounded-xl text-sm font-display font-bold"
            style={{
              backgroundColor: `${member.color}20`,
              color: member.color,
            }}
          >
            {member.initials}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3
            className="font-display font-semibold text-[#e8f5ee] text-base
                         leading-snug group-hover:text-white transition-colors"
          >
            {member.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: member.color }}>
            {member.role}
          </p>
          <p className="text-[#4d7a5e] text-[11px] mt-0.5 font-mono">
            {member.area}
          </p>
        </div>
      </div>

      {/* Bio */}
      <p
        className="text-[#4d7a5e] text-xs leading-relaxed mb-4 flex-1
                    group-hover:text-[#8db99a] transition-colors duration-300"
      >
        {member.bio}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {member.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="border-[#1a3d25] text-[#4d7a5e] text-[10px] px-2 py-0
                       hover:border-[#2eab5f]/30 hover:text-[#8db99a]
                       transition-colors cursor-default"
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* Stats + links */}
      <div
        className="flex items-center justify-between pt-4
                      border-t border-[#1a3d25]"
      >
        {/* Stats */}
        <div className="flex gap-4">
          <div>
            <p className="font-display font-bold text-sm text-[#e8f5ee]">
              {member.publications}
            </p>
            <p
              className="text-[#4d7a5e] text-[10px] font-mono
                          uppercase tracking-wider"
            >
              Papers
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-sm text-[#e8f5ee]">
              {member.projects}
            </p>
            <p
              className="text-[#4d7a5e] text-[10px] font-mono
                          uppercase tracking-wider"
            >
              Projects
            </p>
          </div>
        </div>

        {/* Action links */}
        <div className="flex items-center gap-2">
          <Link
            href={`mailto:${member.email}`}
            className="w-7 h-7 rounded-lg border border-[#1a3d25]
                       flex items-center justify-center
                       text-[#4d7a5e] hover:text-[#e8f5ee]
                       hover:border-[#2eab5f]/40 hover:bg-[#0a1a10]
                       transition-all duration-200"
          >
            <Mail className="w-3 h-3" />
          </Link>
          <Link
            href={member.linkedin}
            className="w-7 h-7 rounded-lg border border-[#1a3d25]
                       flex items-center justify-center
                       text-[#4d7a5e] hover:text-[#e8f5ee]
                       hover:border-[#2eab5f]/40 hover:bg-[#0a1a10]
                       transition-all duration-200"
          >
            {/* <Linkedin className="w-3 h-3" /> */}
          </Link>
          <Link
            href={member.scholar}
            className="w-7 h-7 rounded-lg border border-[#1a3d25]
                       flex items-center justify-center
                       text-[#4d7a5e] hover:text-[#e8f5ee]
                       hover:border-[#2eab5f]/40 hover:bg-[#0a1a10]
                       transition-all duration-200"
          >
            <BookOpen className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
