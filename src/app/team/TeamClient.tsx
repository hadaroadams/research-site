"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Mail,
//   Linkedin,
  BookOpen,
  X,
  Users,
  FlaskConical,
  FileText,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const departments = [
  "All",
  "Artificial Intelligence",
  "Biotechnology",
  "Climate Science",
  "Health Research",
  "Data Science",
  "Robotics",
  "Engineering",
];

const roles = [
  "All",
  "Director",
  "Professor",
  "Principal Scientist",
  "Research Fellow",
  "Intern",
];

const team = [
  {
    name: "Dr. Amara Osei",
    role: "Director of Research",
    department: "Biotechnology",
    initials: "AO",
    color: "#2eab5f",
    bio: "Pioneer in CRISPR-based therapeutic development with 20+ years of fieldwork across sub-Saharan Africa and Europe. Dr. Osei leads all biotech research programs and chairs the institute's ethics committee.",
    publications: 47,
    projects: 8,
    email: "a.osei@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["CRISPR", "Gene Therapy", "Tropical Disease", "Ethics"],
    joined: "2010",
    featured: true,
  },
  {
    name: "Prof. Lin Chen",
    role: "Lead AI Scientist",
    department: "Artificial Intelligence",
    initials: "LC",
    color: "#22d3ee",
    bio: "Specializes in neural scaling laws, large language model architectures, and AI applications in scientific discovery. Previously at DeepMind and OpenAI.",
    publications: 63,
    projects: 11,
    email: "l.chen@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Deep Learning", "NLP", "Neural Scaling", "AI Safety"],
    joined: "2014",
    featured: true,
  },
  {
    name: "Dr. Sofia Martinez",
    role: "Head of Climate Division",
    department: "Climate Science",
    initials: "SM",
    color: "#60a5fa",
    bio: "Leads atmospheric modeling initiatives and carbon sequestration research. Her work directly informs IPCC climate assessment reports.",
    publications: 38,
    projects: 6,
    email: "s.martinez@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Atmospheric Modeling", "Carbon Systems", "Climate Policy"],
    joined: "2012",
    featured: true,
  },
  {
    name: "Dr. James Adeyemi",
    role: "Senior Research Fellow",
    department: "Health Research",
    initials: "JA",
    color: "#f87171",
    bio: "Epidemiologist focused on precision medicine and federated learning frameworks for privacy-preserving health systems across West Africa.",
    publications: 29,
    projects: 7,
    email: "j.adeyemi@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Epidemiology", "Precision Medicine", "Health Data"],
    joined: "2016",
    featured: false,
  },
  {
    name: "Dr. Sung-min Park",
    role: "Principal Scientist",
    department: "Data Science",
    initials: "SP",
    color: "#a78bfa",
    bio: "Expert in large-scale statistical modeling and predictive systems applied to biological and environmental datasets. Leads the SciData open dataset initiative.",
    publications: 41,
    projects: 9,
    email: "s.park@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Statistical Modeling", "Bioinformatics", "Predictive Systems"],
    joined: "2015",
    featured: false,
  },
  {
    name: "Dr. Nadia Kovač",
    role: "Robotics Research Lead",
    department: "Robotics",
    initials: "NK",
    color: "#fb923c",
    bio: "Designs autonomous systems for extreme environments — from deep-sea exploration to planetary surface navigation and surgical robotics.",
    publications: 22,
    projects: 5,
    email: "n.kovac@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Autonomous Systems", "HRI", "Deep Sea", "Surgical Robotics"],
    joined: "2018",
    featured: false,
  },
  {
    name: "Prof. Kwame Asante",
    role: "Professor of Engineering",
    department: "Engineering",
    initials: "KA",
    color: "#fbbf24",
    bio: "Quantum computing hardware researcher and materials scientist. Leads the QuantumLab initiative and holds 14 patents in advanced photonics.",
    publications: 55,
    projects: 10,
    email: "k.asante@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Quantum Computing", "Photonics", "Advanced Materials"],
    joined: "2011",
    featured: false,
  },
  {
    name: "Dr. Yuki Tanaka",
    role: "Research Fellow",
    department: "Artificial Intelligence",
    initials: "YT",
    color: "#22d3ee",
    bio: "Focuses on reinforcement learning and multi-agent systems with applications in robotic coordination and autonomous scientific experimentation.",
    publications: 18,
    projects: 4,
    email: "y.tanaka@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Reinforcement Learning", "Multi-Agent Systems", "Robotics"],
    joined: "2020",
    featured: false,
  },
  {
    name: "Dr. Fatima Al-Hassan",
    role: "Principal Scientist",
    department: "Health Research",
    initials: "FA",
    color: "#f87171",
    bio: "Leads drug discovery pipelines combining quantum optimization and ML. Her work on malaria diagnostics has been deployed across 6 countries.",
    publications: 33,
    projects: 6,
    email: "f.alhassan@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Drug Discovery", "Quantum Biology", "Malaria", "Diagnostics"],
    joined: "2017",
    featured: false,
  },
  {
    name: "Kofi Mensah",
    role: "Research Intern",
    department: "Data Science",
    initials: "KM",
    color: "#a78bfa",
    bio: "PhD candidate at KNUST specializing in causal inference methods for health data. Currently building the CausalML open-source toolkit.",
    publications: 3,
    projects: 2,
    email: "k.mensah@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Causal Inference", "Health Data", "Open Source"],
    joined: "2025",
    featured: false,
  },
  {
    name: "Dr. Elena Volkov",
    role: "Senior Research Fellow",
    department: "Climate Science",
    initials: "EV",
    color: "#60a5fa",
    bio: "Oceanographer studying deep-sea carbon sequestration and ocean acidification dynamics. Leads the OceanCO2 monitoring program.",
    publications: 27,
    projects: 4,
    email: "e.volkov@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Oceanography", "Carbon Sequestration", "Ocean Acidification"],
    joined: "2019",
    featured: false,
  },
  {
    name: "Dr. Marcus Webb",
    role: "Research Fellow",
    department: "Robotics",
    initials: "MW",
    color: "#fb923c",
    bio: "Soft robotics specialist building bio-inspired actuators for surgical and rehabilitation applications. Previously at MIT CSAIL.",
    publications: 14,
    projects: 3,
    email: "m.webb@nexusinstitute.org",
    linkedin: "#",
    scholar: "#",
    tags: ["Soft Robotics", "Bio-Inspired Design", "Medical Devices"],
    joined: "2021",
    featured: false,
  },
];

export default function TeamClient() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [role, setRole] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return team.filter((m) => {
      const matchSearch =
        search === "" ||
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchDept = dept === "All" || m.department === dept;
      const matchRole = role === "All" || m.role.includes(role);
      return matchSearch && matchDept && matchRole;
    });
  }, [search, dept, role]);

  const selectedMember = team.find((m) => m.name === selected) ?? null;

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Page header */}
      <div className="py-12 border-b border-[#1a3d25] mb-10">
        <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
          The People
        </p>
        <div
          className="flex flex-col md:flex-row md:items-end
                        justify-between gap-6"
        >
          <h1 className="font-display font-bold text-5xl text-[#e8f5ee] leading-tight">
            Our <span className="text-[#2eab5f]">Scientists</span>
          </h1>
          <div className="flex gap-8">
            {[
              { icon: Users, value: "340+", label: "Researchers" },
              { icon: GraduationCap, value: "48", label: "PhDs on Staff" },
              { icon: FlaskConical, value: "87", label: "Active Projects" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-[#2eab5f]" />
                <div>
                  <p className="font-display font-bold text-lg text-[#e8f5ee]">
                    {value}
                  </p>
                  <p
                    className="text-[#4d7a5e] text-[11px] font-mono uppercase
                                tracking-wider"
                  >
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2
                             w-4 h-4 text-[#4d7a5e]"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or research topic..."
            className="pl-10 bg-[#0a1a10] border-[#1a3d25] text-[#e8f5ee]
                       placeholder:text-[#4d7a5e] focus:border-[#2eab5f]/50 h-10"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2
                         text-[#4d7a5e] hover:text-[#e8f5ee] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Department filter pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {departments.map((d) => (
          <button
            key={d}
            onClick={() => setDept(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border
                        transition-all duration-200
                        ${
                          dept === d
                            ? "bg-[#2eab5f]/15 text-[#2eab5f] border-[#2eab5f]/40"
                            : "bg-transparent text-[#4d7a5e] border-[#1a3d25] hover:border-[#2eab5f]/30 hover:text-[#8db99a]"
                        }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-[#4d7a5e] text-xs font-mono mb-6">
        Showing <span className="text-[#2eab5f]">{filtered.length}</span> of{" "}
        {team.length} team members
      </p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Team grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((member) => (
            <MemberCard
              key={member.name}
              member={member}
              isSelected={selected === member.name}
              onClick={() =>
                setSelected(selected === member.name ? null : member.name)
              }
            />
          ))}

          {filtered.length === 0 && (
            <div
              className="col-span-3 flex flex-col items-center
                            justify-center py-24 gap-3"
            >
              <Users className="w-10 h-10 text-[#1a3d25]" />
              <p className="text-[#4d7a5e] text-sm font-mono">
                No team members match your search
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setDept("All");
                  setRole("All");
                }}
                className="text-xs text-[#2eab5f] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Profile drawer — desktop */}
        {selectedMember && (
          <div className="lg:w-80 shrink-0">
            <ProfilePanel
              member={selectedMember}
              onClose={() => setSelected(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Member Card ──────────────────────────────────────────────────────────────
function MemberCard({
  member,
  isSelected,
  onClick,
}: {
  member: (typeof team)[0];
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`group relative flex flex-col p-5 rounded-2xl border
                  cursor-pointer transition-all duration-200
                  ${
                    isSelected
                      ? "border-[#2eab5f]/50 bg-[#0f2318]"
                      : "border-[#1a3d25] bg-[#0a1a10] hover:border-[#2eab5f]/30 hover:bg-[#0d1f12]"
                  }`}
    >
      {/* Avatar + name */}
      <div className="flex items-start gap-3 mb-4">
        <Avatar
          className="w-11 h-11 rounded-xl border-2 shrink-0"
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
            className="font-display font-semibold text-[#e8f5ee] text-sm
                         leading-snug group-hover:text-white transition-colors"
          >
            {member.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: member.color }}>
            {member.role}
          </p>
          <p className="text-[#4d7a5e] text-[11px] font-mono mt-0.5">
            {member.department}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {member.tags.slice(0, 2).map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="border-[#1a3d25] text-[#4d7a5e] text-[10px] px-2 py-0"
          >
            {tag}
          </Badge>
        ))}
        {member.tags.length > 2 && (
          <Badge
            variant="outline"
            className="border-[#1a3d25] text-[#4d7a5e] text-[10px] px-2 py-0"
          >
            +{member.tags.length - 2}
          </Badge>
        )}
      </div>

      {/* Stats + arrow */}
      <div
        className="flex items-center justify-between pt-3
                      border-t border-[#1a3d25]"
      >
        <div className="flex gap-4">
          <div>
            <p className="font-display font-bold text-sm text-[#e8f5ee]">
              {member.publications}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono uppercase">
              Papers
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-sm text-[#e8f5ee]">
              {member.projects}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono uppercase">
              Projects
            </p>
          </div>
        </div>
        <ArrowUpRight
          className={`w-4 h-4 transition-all duration-200
                      ${
                        isSelected
                          ? "text-[#2eab5f]"
                          : "text-[#1a3d25] group-hover:text-[#4d7a5e]"
                      }`}
        />
      </div>
    </div>
  );
}

// ─── Profile Panel ────────────────────────────────────────────────────────────
function ProfilePanel({
  member,
  onClose,
}: {
  member: (typeof team)[0];
  onClose: () => void;
}) {
  return (
    <div
      className="sticky top-28 rounded-2xl border border-[#2eab5f]/30
                    bg-[#0a1a10] overflow-hidden"
    >
      {/* Header */}
      <div className="relative px-6 py-6 border-b border-[#1a3d25]">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background: `radial-gradient(circle at top right,
                          ${member.color}, transparent 60%)`,
          }}
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-6 h-6 rounded-lg
                     flex items-center justify-center
                     text-[#4d7a5e] hover:text-[#e8f5ee]
                     hover:bg-[#0d2116] transition-all duration-200 z-10"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <Avatar
            className="w-16 h-16 rounded-2xl border-2"
            style={{ borderColor: `${member.color}50` }}
          >
            <AvatarFallback
              className="rounded-2xl text-xl font-display font-bold"
              style={{
                backgroundColor: `${member.color}20`,
                color: member.color,
              }}
            >
              {member.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-display font-bold text-[#e8f5ee] text-lg">
              {member.name}
            </h3>
            <p className="text-sm mt-0.5" style={{ color: member.color }}>
              {member.role}
            </p>
            <p className="text-[#4d7a5e] text-xs font-mono mt-0.5">
              {member.department} · Since {member.joined}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 py-5 flex flex-col gap-5">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              icon: FileText,
              value: member.publications,
              label: "Publications",
            },
            { icon: FlaskConical, value: member.projects, label: "Projects" },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center py-3 rounded-xl
                         border border-[#1a3d25] bg-[#080d0a]"
            >
              <Icon className="w-3.5 h-3.5 text-[#2eab5f] mb-1.5" />
              <p className="font-display font-bold text-lg text-[#e8f5ee]">
                {value}
              </p>
              <p className="text-[#4d7a5e] text-[10px] font-mono uppercase">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-2"
          >
            Biography
          </p>
          <p className="text-[#8db99a] text-xs leading-relaxed">{member.bio}</p>
        </div>

        {/* Tags */}
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-2"
          >
            Research Interests
          </p>
          <div className="flex flex-wrap gap-1.5">
            {member.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-[#1a3d25] text-[#4d7a5e] text-[10px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Contact links */}
        <div className="flex flex-col gap-2 pt-2 border-t border-[#1a3d25]">
          <Link
            href={`mailto:${member.email}`}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg
                       border border-[#1a3d25] text-[#8db99a] text-xs
                       hover:bg-[#0d2116] hover:text-[#e8f5ee]
                       hover:border-[#2eab5f]/30 transition-all duration-200"
          >
            <Mail className="w-3.5 h-3.5 text-[#2eab5f]" />
            {member.email}
          </Link>
          <div className="flex gap-2">
            <Link
              href={member.linkedin}
              className="flex-1 flex items-center justify-center gap-2
                         px-3 py-2 rounded-lg border border-[#1a3d25]
                         text-[#8db99a] text-xs hover:bg-[#0d2116]
                         hover:text-[#e8f5ee] hover:border-[#2eab5f]/30
                         transition-all duration-200"
            >
              {/* <Linkedin className="w-3.5 h-3.5" /> */}
              LinkedIn
            </Link>
            <Link
              href={member.scholar}
              className="flex-1 flex items-center justify-center gap-2
                         px-3 py-2 rounded-lg border border-[#1a3d25]
                         text-[#8db99a] text-xs hover:bg-[#0d2116]
                         hover:text-[#e8f5ee] hover:border-[#2eab5f]/30
                         transition-all duration-200"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Scholar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
