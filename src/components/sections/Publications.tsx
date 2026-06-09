"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  Filter,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const publications = [
  {
    id: 1,
    type: "Journal",
    title: "Neural Scaling Laws in Climate Prediction Models",
    authors: ["Chen, A.", "Osei, K.", "Martinez, L."],
    journal: "Nature Scientific Reports",
    year: "2024",
    doi: "10.1038/s41598-024-00001-x",
    tags: ["AI", "Climate"],
    featured: true,
  },
  {
    id: 2,
    type: "Journal",
    title: "CRISPR Applications in Tropical Disease Eradication",
    authors: ["Osei, K.", "Adeyemi, J.", "Park, S."],
    journal: "Cell Research",
    year: "2024",
    doi: "10.1038/cr.2024.001",
    tags: ["Biotech", "Health"],
    featured: true,
  },
  {
    id: 3,
    type: "Conference",
    title: "Autonomous Robotic Systems for Deep Sea Exploration",
    authors: ["Martinez, L.", "Chen, A."],
    journal: "IEEE Robotics & Automation",
    year: "2024",
    doi: "10.1109/ICRA.2024.001",
    tags: ["Robotics"],
    featured: false,
  },
  {
    id: 4,
    type: "Journal",
    title: "Large-Scale Carbon Sequestration via Bioengineered Algae",
    authors: ["Park, S.", "Osei, K."],
    journal: "Science Advances",
    year: "2023",
    doi: "10.1126/sciadv.2023.001",
    tags: ["Climate", "Biotech"],
    featured: false,
  },
  {
    id: 5,
    type: "Whitepaper",
    title: "Federated Learning Frameworks for Privacy-Preserving Health Data",
    authors: ["Adeyemi, J.", "Chen, A.", "Park, S."],
    journal: "Nexus Institute Technical Reports",
    year: "2023",
    doi: null,
    tags: ["AI", "Health"],
    featured: false,
  },
  {
    id: 6,
    type: "Journal",
    title: "Quantum-Enhanced Optimization for Drug Discovery Pipelines",
    authors: ["Martinez, L.", "Osei, K."],
    journal: "Nature Computational Science",
    year: "2023",
    doi: "10.1038/s43588-023-001",
    tags: ["Health", "Data Science"],
    featured: false,
  },
];

const typeColors: Record<string, { bg: string; text: string; border: string }> =
  {
    Journal: { bg: "#2eab5f15", text: "#2eab5f", border: "#2eab5f30" },
    Conference: { bg: "#22d3ee15", text: "#22d3ee", border: "#22d3ee30" },
    Whitepaper: { bg: "#a78bfa15", text: "#a78bfa", border: "#a78bfa30" },
    Report: { bg: "#fbbf2415", text: "#fbbf24", border: "#fbbf2430" },
  };

export default function Publications() {
  return (
    <section className="relative py-28 px-6 bg-[#080d0a] overflow-hidden">
      {/* Subtle top border glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
                      w-[600px] h-px bg-gradient-to-r
                      from-transparent via-[#2eab5f]/40 to-transparent"
      />

      {/* Background glow */}
      <div
        className="absolute top-20 right-0
                      w-[400px] h-[400px] rounded-full
                      bg-[#22d3ee]/4 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
              Research Output
            </p>
            <h2
              className="font-display font-bold text-4xl sm:text-5xl
                           text-[#e8f5ee] leading-tight"
            >
              Latest <span className="text-[#2eab5f]">Publications</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-[#1a3d25] text-[#8db99a] hover:bg-[#0a1a10]
                         hover:text-[#e8f5ee] gap-2"
            >
              <Filter className="w-3.5 h-3.5" />
              Filter
            </Button>
            <Button
              size="sm"
              className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                         font-semibold gap-2"
              asChild
            >
              <Link href="/publications">
                View Library
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Featured publications — top 2 large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {publications
            .filter((p) => p.featured)
            .map((pub) => (
              <FeaturedCard key={pub.id} pub={pub} />
            ))}
        </div>

        {/* Rest — compact list rows */}
        <div className="rounded-2xl border border-[#1a3d25] overflow-hidden">
          {publications
            .filter((p) => !p.featured)
            .map((pub, i, arr) => (
              <PublicationRow
                key={pub.id}
                pub={pub}
                isLast={i === arr.length - 1}
              />
            ))}
        </div>

        {/* Stats footer */}
        <div className="mt-10 grid grid-cols-3 gap-4">
          {[
            { value: "1,240+", label: "Total Publications" },
            { value: "48", label: "Journals & Venues" },
            { value: "320+", label: "Open Access Papers" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center py-5 rounded-xl
                         border border-[#1a3d25] bg-[#0a1a10]/50"
            >
              <span className="font-display font-bold text-2xl text-[#2eab5f]">
                {s.value}
              </span>
              <span
                className="text-[#4d7a5e] text-xs font-mono tracking-wide
                               uppercase mt-1"
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Featured Card ────────────────────────────────────────────────────────────
function FeaturedCard({ pub }: { pub: (typeof publications)[0] }) {
  const colors = typeColors[pub.type] ?? typeColors["Journal"];

  return (
    <div
      className="group relative flex flex-col p-6 rounded-2xl
                 bg-[#0a1a10] border border-[#1a3d25]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-300 overflow-hidden"
    >
      {/* Top glow on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-px
                      bg-gradient-to-r from-transparent via-[#2eab5f]/0
                      group-hover:via-[#2eab5f]/60 to-transparent
                      transition-all duration-500"
      />

      {/* Type badge */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-[10px] font-mono tracking-widest uppercase
                     px-2.5 py-1 rounded-full border"
          style={{
            backgroundColor: colors.bg,
            color: colors.text,
            borderColor: colors.border,
          }}
        >
          {pub.type}
        </span>
        <span className="text-[#4d7a5e] text-xs font-mono">{pub.year}</span>
      </div>

      {/* Title */}
      <h3
        className="font-display font-semibold text-[#e8f5ee] text-lg
                     leading-snug mb-3 group-hover:text-white
                     transition-colors flex-1"
      >
        {pub.title}
      </h3>

      {/* Authors */}
      <p className="text-[#4d7a5e] text-xs mb-1">{pub.authors.join(", ")}</p>

      {/* Journal */}
      <p className="text-[#8db99a] text-xs font-medium italic mb-5">
        {pub.journal}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {pub.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="border-[#1a3d25] text-[#4d7a5e] text-[10px]
                       hover:border-[#2eab5f]/30 hover:text-[#8db99a]
                       transition-colors"
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#1a3d25]">
        {pub.doi && (
          <Link
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            className="flex items-center gap-1.5 text-xs text-[#4d7a5e]
                       hover:text-[#2eab5f] transition-colors font-mono"
          >
            <ExternalLink className="w-3 h-3" />
            DOI
          </Link>
        )}
        <Link
          href={`/publications/${pub.id}`}
          className="flex items-center gap-1.5 text-xs text-[#4d7a5e]
                     hover:text-[#2eab5f] transition-colors font-mono"
        >
          <BookOpen className="w-3 h-3" />
          Abstract
        </Link>
        <Link
          href={`/publications/${pub.id}/download`}
          className="flex items-center gap-1.5 text-xs text-[#4d7a5e]
                     hover:text-[#2eab5f] transition-colors font-mono ml-auto"
        >
          <Download className="w-3 h-3" />
          PDF
        </Link>
      </div>
    </div>
  );
}

// ─── Publication Row ──────────────────────────────────────────────────────────
function PublicationRow({
  pub,
  isLast,
}: {
  pub: (typeof publications)[0];
  isLast: boolean;
}) {
  const colors = typeColors[pub.type] ?? typeColors["Journal"];

  return (
    <div
      className={`group flex items-start gap-4 px-6 py-5
                  bg-[#0a1a10] hover:bg-[#0f2318]
                  transition-colors duration-200
                  ${!isLast ? "border-b border-[#1a3d25]" : ""}`}
    >
      {/* Type pill */}
      <span
        className="shrink-0 mt-0.5 text-[9px] font-mono tracking-widest
                   uppercase px-2 py-0.5 rounded-full border"
        style={{
          backgroundColor: colors.bg,
          color: colors.text,
          borderColor: colors.border,
        }}
      >
        {pub.type}
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4
          className="font-display font-medium text-[#e8f5ee] text-sm
                       leading-snug mb-1 group-hover:text-white
                       transition-colors truncate"
        >
          {pub.title}
        </h4>
        <p className="text-[#4d7a5e] text-xs truncate">
          {pub.authors.join(", ")} &mdash;{" "}
          <span className="italic text-[#8db99a]/60">{pub.journal}</span>
        </p>
      </div>

      {/* Year + arrow */}
      <div className="shrink-0 flex items-center gap-3">
        <span className="text-[#4d7a5e] text-xs font-mono">{pub.year}</span>
        <Link href={`/publications/${pub.id}`}>
          <ArrowUpRight
            className="w-4 h-4 text-[#1a3d25] group-hover:text-[#2eab5f]
                       transition-colors duration-200"
          />
        </Link>
      </div>
    </div>
  );
}
