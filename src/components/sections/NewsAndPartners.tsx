"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const news = [
  {
    id: 1,
    category: "Breakthrough",
    title:
      "Nexus Institute Achieves First Successful Lab-Grown Neural Tissue Integration",
    excerpt:
      "A landmark moment in biomedical research — our team has successfully integrated lab-grown neural tissue with living organisms, opening new pathways for treating degenerative diseases.",
    date: "June 5, 2026",
    readTime: "4 min read",
    featured: true,
    tag: "Biotechnology",
    tagColor: "#2eab5f",
  },
  {
    id: 2,
    category: "Publication",
    title: "New Paper on Quantum-Enhanced Drug Discovery Published in Nature",
    excerpt:
      "Our computational chemistry team published groundbreaking findings on using quantum computing to accelerate early-stage drug discovery pipelines.",
    date: "May 28, 2026",
    readTime: "3 min read",
    featured: false,
    tag: "Health Research",
    tagColor: "#f87171",
  },
  {
    id: 3,
    category: "Event",
    title: "Nexus Annual Research Symposium — Registration Now Open",
    excerpt:
      "Join 500+ scientists, researchers, and innovators at our flagship annual event. Three days of talks, workshops, and collaborative sessions.",
    date: "May 20, 2026",
    readTime: "2 min read",
    featured: false,
    tag: "Event",
    tagColor: "#fbbf24",
  },
  {
    id: 4,
    category: "Partnership",
    title:
      "Strategic Alliance Formed with European Space Agency for Astrobiology Research",
    excerpt:
      "A new five-year partnership will fund joint research into extremophile biology and its implications for extraterrestrial life detection.",
    date: "May 12, 2026",
    readTime: "3 min read",
    featured: false,
    tag: "Collaboration",
    tagColor: "#22d3ee",
  },
];

const partners = [
  { name: "MIT", abbr: "MIT", category: "University" },
  { name: "CERN", abbr: "CERN", category: "Research Lab" },
  { name: "WHO", abbr: "WHO", category: "Global Health" },
  { name: "NASA", abbr: "NASA", category: "Space Agency" },
  { name: "Oxford", abbr: "OXF", category: "University" },
  { name: "Max Planck", abbr: "MPG", category: "Research Institute" },
  { name: "NIH", abbr: "NIH", category: "Health Institute" },
  { name: "ETH Zürich", abbr: "ETH", category: "University" },
];

const categoryColors: Record<string, string> = {
  Breakthrough: "#2eab5f",
  Publication: "#22d3ee",
  Event: "#fbbf24",
  Partnership: "#a78bfa",
};

export default function NewsAndPartners() {
  return (
    <>
      {/* ── News Section ───────────────────────────────────── */}
      <section className="relative py-28 px-6 bg-[#080d0a] overflow-hidden">
        {/* Top border glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2
                        w-[600px] h-px bg-gradient-to-r
                        from-transparent via-[#2eab5f]/40 to-transparent"
        />

        {/* BG glow */}
        <div
          className="absolute bottom-0 right-0
                        w-[500px] h-[400px] rounded-full
                        bg-[#a78bfa]/4 blur-[120px] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div
            className="flex flex-col md:flex-row md:items-end
                          justify-between gap-6 mb-12"
          >
            <div>
              <p
                className="font-mono text-[#2eab5f] text-xs
                            tracking-[0.3em] uppercase mb-4"
              >
                Latest Updates
              </p>
              <h2
                className="font-display font-bold text-4xl sm:text-5xl
                             text-[#e8f5ee] leading-tight"
              >
                News &amp; <span className="text-[#2eab5f]">Events</span>
              </h2>
            </div>
            <Link
              href="/news"
              className="group flex items-center gap-2 text-sm text-[#4d7a5e]
                         hover:text-[#2eab5f] transition-colors duration-200
                         font-mono self-end md:self-auto"
            >
              All updates
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5
                           group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* News grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Featured — large left card */}
            <FeaturedNewsCard news={news[0]} />

            {/* Right column — 3 compact cards */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {news.slice(1).map((item) => (
                <CompactNewsCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners Section ───────────────────────────────── */}
      <section className="relative py-20 px-6 bg-[#050f0a] overflow-hidden">
        {/* Top border glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2
                        w-[600px] h-px bg-gradient-to-r
                        from-transparent via-[#1a3d25]/80 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p
              className="font-mono text-[#2eab5f] text-xs
                          tracking-[0.3em] uppercase mb-4"
            >
              Global Network
            </p>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl
                           text-[#e8f5ee]"
            >
              Partners &amp;{" "}
              <span className="text-[#2eab5f]">Collaborators</span>
            </h2>
          </div>

          {/* Partners grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-10">
            {partners.map((partner) => (
              <PartnerCard key={partner.name} partner={partner} />
            ))}
          </div>

          {/* Bottom stat strip */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center
                          gap-8 pt-10 border-t border-[#1a3d25]"
          >
            {[
              { value: "200+", label: "Partner Organizations" },
              { value: "48", label: "Countries Represented" },
              { value: "$120M", label: "in Collaborative Grants" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1">
                <span className="font-display font-bold text-2xl text-[#2eab5f]">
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
        </div>
      </section>
    </>
  );
}

// ─── Featured News Card ───────────────────────────────────────────────────────
type NewsItem = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured: boolean;
  tag: string;
  tagColor: string;
};

function FeaturedNewsCard({ news }: { news: NewsItem }) {
  const catColor = categoryColors[news.category] ?? "#2eab5f";

  return (
    <Link
      href={`/news/${news.id}`}
      className="group relative flex flex-col p-6 rounded-2xl
                 bg-[#0a1a10] border border-[#1a3d25]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-300 overflow-hidden"
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
        style={{
          background: `linear-gradient(to right, ${catColor}, transparent)`,
        }}
      />

      {/* Category badge */}
      <span
        className="self-start text-[10px] font-mono tracking-widest uppercase
                   px-2.5 py-1 rounded-full border mb-4"
        style={{
          backgroundColor: `${catColor}15`,
          color: catColor,
          borderColor: `${catColor}30`,
        }}
      >
        {news.category}
      </span>

      {/* Title */}
      <h3
        className="font-display font-bold text-[#e8f5ee] text-xl
                     leading-snug mb-3 flex-1 group-hover:text-white
                     transition-colors"
      >
        {news.title}
      </h3>

      {/* Excerpt */}
      <p
        className="text-[#4d7a5e] text-sm leading-relaxed mb-6
                    group-hover:text-[#8db99a] transition-colors duration-300"
      >
        {news.excerpt}
      </p>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-4
                      border-t border-[#1a3d25]"
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[#4d7a5e] text-xs font-mono">
            <Calendar className="w-3 h-3" />
            {news.date}
          </span>
          <span className="flex items-center gap-1.5 text-[#4d7a5e] text-xs font-mono">
            <Clock className="w-3 h-3" />
            {news.readTime}
          </span>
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

// ─── Compact News Card ────────────────────────────────────────────────────────
function CompactNewsCard({ item }: { item: (typeof news)[0] }) {
  const catColor = categoryColors[item.category] ?? "#2eab5f";

  return (
    <Link
      href={`/news/${item.id}`}
      className="group flex items-start gap-4 p-5 rounded-2xl
                 bg-[#0a1a10] border border-[#1a3d25]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-200 overflow-hidden"
    >
      {/* Left accent bar */}
      <div
        className="shrink-0 w-0.5 self-stretch rounded-full opacity-50
                   group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: catColor }}
      />

      <div className="flex-1 min-w-0">
        {/* Category + date */}
        <div className="flex items-center gap-3 mb-2">
          <span
            className="text-[10px] font-mono tracking-wider uppercase"
            style={{ color: catColor }}
          >
            {item.category}
          </span>
          <span className="text-[#4d7a5e] text-[10px] font-mono">
            {item.date}
          </span>
        </div>

        {/* Title */}
        <h4
          className="font-display font-semibold text-[#e8f5ee] text-sm
                       leading-snug mb-1.5 group-hover:text-white
                       transition-colors line-clamp-2"
        >
          {item.title}
        </h4>

        {/* Excerpt */}
        <p
          className="text-[#4d7a5e] text-xs leading-relaxed line-clamp-2
                      group-hover:text-[#8db99a] transition-colors duration-300"
        >
          {item.excerpt}
        </p>
      </div>

      {/* Arrow */}
      <ArrowUpRight
        className="shrink-0 w-4 h-4 mt-1 text-[#1a3d25]
                   group-hover:text-[#2eab5f]
                   group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                   transition-all duration-200"
      />
    </Link>
  );
}

// ─── Partner Card ─────────────────────────────────────────────────────────────
function PartnerCard({ partner }: { partner: (typeof partners)[0] }) {
  return (
    <div
      className="group flex flex-col items-center justify-center gap-2
                 py-5 px-3 rounded-xl border border-[#1a3d25]
                 bg-[#0a1a10] hover:bg-[#0f2318]
                 hover:border-[#2eab5f]/30
                 transition-all duration-200 cursor-default"
    >
      {/* Abbr logo placeholder */}
      <div
        className="w-10 h-10 rounded-lg bg-[#0d2116] border border-[#1a3d25]
                      flex items-center justify-center
                      group-hover:border-[#2eab5f]/30 transition-colors"
      >
        <span
          className="font-mono font-bold text-xs text-[#2eab5f]
                         group-hover:text-[#22d3ee] transition-colors"
        >
          {partner.abbr}
        </span>
      </div>
      <span
        className="text-[#e8f5ee] text-xs font-medium text-center
                       group-hover:text-white transition-colors leading-tight"
      >
        {partner.name}
      </span>
      <span
        className="text-[#4d7a5e] text-[10px] font-mono text-center
                       leading-tight"
      >
        {partner.category}
      </span>
    </div>
  );
}
