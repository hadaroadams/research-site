"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search, Filter, Download, ExternalLink,
  BookOpen, SlidersHorizontal, X, ArrowUpRight,
  FileText, BookMarked, Newspaper, ScrollText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const allPublications = [
  {
    id: 1, type: "Journal", year: "2024",
    title: "Neural Scaling Laws in Climate Prediction Models",
    authors: ["Chen, A.", "Osei, K.", "Martinez, L."],
    journal: "Nature Scientific Reports",
    doi: "10.1038/s41598-024-00001-x",
    tags: ["AI", "Climate"], openAccess: true,
    abstract: "We investigate the scaling behavior of neural networks applied to global climate prediction, demonstrating consistent power-law improvements across model sizes spanning six orders of magnitude.",
    citations: 42,
  },
  {
    id: 2, type: "Journal", year: "2024",
    title: "CRISPR Applications in Tropical Disease Eradication",
    authors: ["Osei, K.", "Adeyemi, J.", "Park, S."],
    journal: "Cell Research",
    doi: "10.1038/cr.2024.001",
    tags: ["Biotech", "Health"], openAccess: true,
    abstract: "This study presents a novel CRISPR-Cas9 framework targeting the genetic mechanisms of three major tropical diseases, with in-vivo validation across primate models.",
    citations: 78,
  },
  {
    id: 3, type: "Conference", year: "2024",
    title: "Autonomous Robotic Systems for Deep Sea Exploration",
    authors: ["Martinez, L.", "Chen, A."],
    journal: "IEEE Robotics & Automation",
    doi: "10.1109/ICRA.2024.001",
    tags: ["Robotics"], openAccess: false,
    abstract: "We present NAUTILUS, an autonomous underwater vehicle system capable of sustained operation at depths exceeding 6,000 meters with real-time terrain mapping.",
    citations: 19,
  },
  {
    id: 4, type: "Journal", year: "2023",
    title: "Large-Scale Carbon Sequestration via Bioengineered Algae",
    authors: ["Park, S.", "Osei, K."],
    journal: "Science Advances",
    doi: "10.1126/sciadv.2023.001",
    tags: ["Climate", "Biotech"], openAccess: true,
    abstract: "Bioengineered strains of Chlorella vulgaris demonstrate 340% improved carbon fixation rates under controlled ocean conditions, offering a scalable geoengineering pathway.",
    citations: 55,
  },
  {
    id: 5, type: "Whitepaper", year: "2023",
    title: "Federated Learning Frameworks for Privacy-Preserving Health Data",
    authors: ["Adeyemi, J.", "Chen, A.", "Park, S."],
    journal: "Nexus Institute Technical Reports",
    doi: null,
    tags: ["AI", "Health"], openAccess: true,
    abstract: "A comprehensive framework for training machine learning models on distributed health datasets without centralizing patient data, validated across 12 hospital systems.",
    citations: 31,
  },
  {
    id: 6, type: "Journal", year: "2023",
    title: "Quantum-Enhanced Optimization for Drug Discovery Pipelines",
    authors: ["Martinez, L.", "Osei, K."],
    journal: "Nature Computational Science",
    doi: "10.1038/s43588-023-001",
    tags: ["Health", "Data Science"], openAccess: false,
    abstract: "Quantum annealing algorithms applied to molecular docking problems yield 28x speedup over classical methods in early-stage lead compound identification.",
    citations: 67,
  },
  {
    id: 7, type: "Report", year: "2023",
    title: "Global Biodiversity Index: Annual Assessment Report 2023",
    authors: ["Martinez, L.", "Adeyemi, J."],
    journal: "Nexus Environmental Division",
    doi: null,
    tags: ["Environmental"], openAccess: true,
    abstract: "Comprehensive annual assessment of global biodiversity indicators across 180 countries, with trend analysis and policy recommendations for conservation.",
    citations: 23,
  },
  {
    id: 8, type: "Conference", year: "2022",
    title: "Transformer Architectures for Protein Structure Prediction",
    authors: ["Chen, A.", "Park, S."],
    journal: "NeurIPS 2022",
    doi: "10.48550/arxiv.2022.001",
    tags: ["AI", "Biotech"], openAccess: true,
    abstract: "We introduce BioFormer, a transformer-based model that achieves state-of-the-art accuracy on protein folding benchmarks while requiring 60% less compute than prior approaches.",
    citations: 112,
  },
];

const types = ["All", "Journal", "Conference", "Whitepaper", "Report"];
const allTags = ["AI", "Climate", "Biotech", "Health", "Robotics", "Data Science", "Environmental"];

const typeIcons: Record<string, React.ElementType> = {
  Journal:    BookMarked,
  Conference: Newspaper,
  Whitepaper: ScrollText,
  Report:     FileText,
};

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  Journal:    { bg: "#2eab5f15", text: "#2eab5f", border: "#2eab5f30" },
  Conference: { bg: "#22d3ee15", text: "#22d3ee", border: "#22d3ee30" },
  Whitepaper: { bg: "#a78bfa15", text: "#a78bfa", border: "#a78bfa30" },
  Report:     { bg: "#fbbf2415", text: "#fbbf24", border: "#fbbf2430" },
};

export default function PublicationsClient() {
  const [search,       setSearch]       = useState("");
  const [activeType,   setActiveType]   = useState("All");
  const [activeTags,   setActiveTags]   = useState<string[]>([]);
  const [openAccessOnly, setOpenAccessOnly] = useState(false);
  const [expandedId,   setExpandedId]   = useState<number | null>(null);
  const [showFilters,  setShowFilters]  = useState(false);

  const filtered = useMemo(() => {
    return allPublications.filter((p) => {
      const matchSearch =
        search === "" ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.authors.some((a) => a.toLowerCase().includes(search.toLowerCase())) ||
        p.journal.toLowerCase().includes(search.toLowerCase());

      const matchType = activeType === "All" || p.type === activeType;

      const matchTags =
        activeTags.length === 0 ||
        activeTags.every((t) => p.tags.includes(t));

      const matchAccess = !openAccessOnly || p.openAccess;

      return matchSearch && matchType && matchTags && matchAccess;
    });
  }, [search, activeType, activeTags, openAccessOnly]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">

      {/* Page header */}
      <div className="py-12 border-b border-[#1a3d25] mb-8">
        <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
          Research Output
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display font-bold text-5xl text-[#e8f5ee] leading-tight">
              Publications <span className="text-[#2eab5f]">Library</span>
            </h1>
            <p className="text-[#8db99a] mt-3 text-sm max-w-xl">
              Browse, filter, and download our full catalogue of
              research papers, conference proceedings, technical
              reports, and whitepapers.
            </p>
          </div>

          {/* Quick stats */}
          <div className="flex gap-6 shrink-0">
            {[
              { value: "1,240+", label: "Total" },
              { value: "320+",   label: "Open Access" },
              { value: "48",     label: "Venues" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display font-bold text-2xl text-[#2eab5f]">
                  {s.value}
                </p>
                <p className="text-[#4d7a5e] text-xs font-mono uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2
                             w-4 h-4 text-[#4d7a5e]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, or journal..."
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

        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className={`border-[#1a3d25] h-10 gap-2 transition-colors
                      ${showFilters
                        ? "bg-[#0a1a10] text-[#2eab5f] border-[#2eab5f]/40"
                        : "text-[#8db99a] hover:bg-[#0a1a10] hover:text-[#e8f5ee]"
                      }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {(activeTags.length > 0 || openAccessOnly) && (
            <span className="w-4 h-4 rounded-full bg-[#2eab5f] text-[#050f0a]
                             text-[10px] font-bold flex items-center justify-center">
              {activeTags.length + (openAccessOnly ? 1 : 0)}
            </span>
          )}
        </Button>
      </div>

      {/* Expanded filters panel */}
      {showFilters && (
        <div className="mb-6 p-5 rounded-xl border border-[#1a3d25]
                        bg-[#0a1a10] flex flex-col gap-4">
          <div>
            <p className="text-xs font-mono text-[#4d7a5e] uppercase
                          tracking-wider mb-3">
              Research Area
            </p>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium
                              border transition-all duration-200
                              ${activeTags.includes(tag)
                                ? "bg-[#2eab5f]/15 text-[#2eab5f] border-[#2eab5f]/40"
                                : "bg-transparent text-[#4d7a5e] border-[#1a3d25] hover:border-[#2eab5f]/30 hover:text-[#8db99a]"
                              }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <Separator className="bg-[#1a3d25]" />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => setOpenAccessOnly(!openAccessOnly)}
                className={`w-10 h-5 rounded-full border transition-all duration-200
                            flex items-center px-0.5 cursor-pointer
                            ${openAccessOnly
                              ? "bg-[#2eab5f] border-[#2eab5f]"
                              : "bg-[#0d2116] border-[#1a3d25]"
                            }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200
                                 ${openAccessOnly ? "translate-x-5" : "translate-x-0"}`} />
              </div>
              <span className="text-xs text-[#8db99a] group-hover:text-[#e8f5ee]
                               transition-colors">
                Open Access only
              </span>
            </label>

            {(activeTags.length > 0 || openAccessOnly) && (
              <button
                onClick={() => { setActiveTags([]); setOpenAccessOnly(false); }}
                className="text-xs text-[#4d7a5e] hover:text-[#f87171]
                           transition-colors font-mono"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* Type tabs */}
      <Tabs value={activeType} onValueChange={setActiveType} className="mb-8">
        <TabsList className="bg-[#0a1a10] border border-[#1a3d25] p-1 h-auto">
          {types.map((type) => (
            <TabsTrigger
              key={type}
              value={type}
              className="text-xs font-mono data-[state=active]:bg-[#2eab5f]/15
                         data-[state=active]:text-[#2eab5f]
                         text-[#4d7a5e] hover:text-[#8db99a]
                         transition-colors px-4 py-2"
            >
              {type}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Results count */}
      <p className="text-[#4d7a5e] text-xs font-mono mb-5">
        Showing{" "}
        <span className="text-[#2eab5f]">{filtered.length}</span>{" "}
        of {allPublications.length} publications
      </p>

      {/* Publications list */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <BookOpen className="w-10 h-10 text-[#1a3d25]" />
            <p className="text-[#4d7a5e] text-sm font-mono">
              No publications match your filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveType("All");
                setActiveTags([]);
                setOpenAccessOnly(false);
              }}
              className="text-xs text-[#2eab5f] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filtered.map((pub) => (
            <PublicationCard
              key={pub.id}
              pub={pub}
              isExpanded={expandedId === pub.id}
              onToggle={() =>
                setExpandedId(expandedId === pub.id ? null : pub.id)
              }
            />
          ))
        )}
      </div>
    </div>
  );
}

// ─── Publication Card ─────────────────────────────────────────────────────────
function PublicationCard({
  pub,
  isExpanded,
  onToggle,
}: {
  pub: (typeof allPublications)[0];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const colors  = typeColors[pub.type]  ?? typeColors["Journal"];
  const TypeIcon = typeIcons[pub.type] ?? FileText;

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden
                  ${isExpanded
                    ? "border-[#2eab5f]/40 bg-[#0f2318]"
                    : "border-[#1a3d25] bg-[#0a1a10] hover:border-[#2eab5f]/30 hover:bg-[#0d1f12]"
                  }`}
    >
      {/* Main row */}
      <div
        className="flex items-start gap-4 p-5 cursor-pointer"
        onClick={onToggle}
      >
        {/* Type icon */}
        <div
          className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
          style={{ backgroundColor: colors.bg }}
        >
          <TypeIcon className="w-4 h-4" style={{ color: colors.text }} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span
              className="text-[10px] font-mono tracking-widest uppercase
                         px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: colors.bg,
                color: colors.text,
                borderColor: colors.border,
              }}
            >
              {pub.type}
            </span>
            {pub.openAccess && (
              <span className="text-[10px] font-mono tracking-wider uppercase
                               px-2 py-0.5 rounded-full border
                               bg-[#22d3ee]/10 text-[#22d3ee] border-[#22d3ee]/30">
                Open Access
              </span>
            )}
            <span className="text-[#4d7a5e] text-xs font-mono">{pub.year}</span>
          </div>

          <h3 className="font-display font-semibold text-[#e8f5ee] text-base
                         leading-snug mb-1">
            {pub.title}
          </h3>

          <p className="text-[#4d7a5e] text-xs mb-1">
            {pub.authors.join(", ")}
          </p>
          <p className="text-[#8db99a]/60 text-xs italic">{pub.journal}</p>
        </div>

        {/* Right: citations + arrow */}
        <div className="shrink-0 flex flex-col items-end gap-2">
          <div className="text-right">
            <p className="font-display font-bold text-sm text-[#e8f5ee]">
              {pub.citations}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono uppercase">
              Citations
            </p>
          </div>
          <ArrowUpRight
            className={`w-4 h-4 transition-all duration-200
                        ${isExpanded
                          ? "text-[#2eab5f] rotate-90"
                          : "text-[#1a3d25]"
                        }`}
          />
        </div>
      </div>

      {/* Expanded abstract + actions */}
      {isExpanded && (
        <div className="px-5 pb-5 border-t border-[#1a3d25]">
          <div className="pt-4">
            <p className="text-xs font-mono text-[#4d7a5e] uppercase
                          tracking-wider mb-2">
              Abstract
            </p>
            <p className="text-[#8db99a] text-sm leading-relaxed mb-5">
              {pub.abstract}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {pub.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-[#1a3d25] text-[#4d7a5e] text-[10px]"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                size="sm"
                className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                           font-semibold h-8 text-xs gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </Button>
              {pub.doi && (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#1a3d25] text-[#8db99a] hover:bg-[#0a1a10]
                             hover:text-[#e8f5ee] h-8 text-xs gap-2"
                  asChild
                >
                  <Link href={`https://doi.org/${pub.doi}`} target="_blank">
                    <ExternalLink className="w-3.5 h-3.5" />
                    View DOI
                  </Link>
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                className="border-[#1a3d25] text-[#8db99a] hover:bg-[#0a1a10]
                           hover:text-[#e8f5ee] h-8 text-xs gap-2"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Cite
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}