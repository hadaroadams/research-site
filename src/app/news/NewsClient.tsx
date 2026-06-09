"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  Clock,
  ArrowUpRight,
  X,
  Tag,
  Megaphone,
  FlaskConical,
  BookOpen,
  Users,
  Newspaper,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type NewsItem = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
  author: string;
  authorRole: string;
  authorInitials: string;
  authorColor: string;
};

const categories = [
  "All",
  "Breakthrough",
  "Publication",
  "Event",
  "Partnership",
  "Announcement",
  "Press Release",
];

const categoryIcons: Record<string, React.ElementType> = {
  Breakthrough: FlaskConical,
  Publication: BookOpen,
  Event: Calendar,
  Partnership: Users,
  Announcement: Megaphone,
  "Press Release": Newspaper,
};

const categoryColors: Record<string, string> = {
  Breakthrough: "#2eab5f",
  Publication: "#22d3ee",
  Event: "#fbbf24",
  Partnership: "#a78bfa",
  Announcement: "#fb923c",
  "Press Release": "#f87171",
};

const news: NewsItem[] = [
  {
    id: 1,
    category: "Breakthrough",
    title:
      "Nexus Institute Achieves First Successful Lab-Grown Neural Tissue Integration",
    excerpt:
      "A landmark moment in biomedical research — our team has successfully integrated lab-grown neural tissue with living organisms, opening new pathways for treating degenerative diseases including Parkinson's and ALS.",
    date: "June 5, 2026",
    readTime: "4 min read",
    featured: true,
    tags: ["Biotechnology", "Neuroscience", "Health"],
    author: "Dr. Amara Osei",
    authorRole: "Director of Research",
    authorInitials: "AO",
    authorColor: "#2eab5f",
  },
  {
    id: 2,
    category: "Publication",
    title: "New Paper on Quantum-Enhanced Drug Discovery Published in Nature",
    excerpt:
      "Our computational chemistry team published groundbreaking findings on using quantum computing to accelerate early-stage drug discovery pipelines by 28x over classical methods.",
    date: "May 28, 2026",
    readTime: "3 min read",
    featured: true,
    tags: ["Health Research", "Quantum", "Drug Discovery"],
    author: "Prof. Lin Chen",
    authorRole: "Lead AI Scientist",
    authorInitials: "LC",
    authorColor: "#22d3ee",
  },
  {
    id: 3,
    category: "Event",
    title: "Nexus Annual Research Symposium — Registration Now Open",
    excerpt:
      "Join 500+ scientists, researchers, and innovators at our flagship annual event. Three days of talks, workshops, and collaborative sessions across all research divisions.",
    date: "May 20, 2026",
    readTime: "2 min read",
    featured: false,
    tags: ["Event", "Conference"],
    author: "Nexus Institute",
    authorRole: "Communications",
    authorInitials: "NI",
    authorColor: "#fbbf24",
  },
  {
    id: 4,
    category: "Partnership",
    title:
      "Strategic Alliance Formed with European Space Agency for Astrobiology Research",
    excerpt:
      "A new five-year partnership will fund joint research into extremophile biology and its implications for extraterrestrial life detection on Mars and Europa.",
    date: "May 12, 2026",
    readTime: "3 min read",
    featured: false,
    tags: ["Collaboration", "Space", "Biology"],
    author: "Dr. Sofia Martinez",
    authorRole: "Head of Climate Division",
    authorInitials: "SM",
    authorColor: "#a78bfa",
  },
  {
    id: 5,
    category: "Announcement",
    title:
      "Nexus Institute Opens Applications for 2026 Research Fellowship Program",
    excerpt:
      "We are accepting applications for 12 fully-funded research fellowships across all divisions. Open to PhD candidates and early-career researchers worldwide.",
    date: "May 5, 2026",
    readTime: "2 min read",
    featured: false,
    tags: ["Fellowship", "Careers", "Academic"],
    author: "Nexus Institute",
    authorRole: "HR & Academic Affairs",
    authorInitials: "NI",
    authorColor: "#fb923c",
  },
  {
    id: 6,
    category: "Breakthrough",
    title:
      "ForestAI System Detects Illegal Deforestation 6x Faster Than Human Analysts",
    excerpt:
      "Our environmental AI system, trained on 10 years of satellite imagery, can now identify deforestation events within hours of occurrence — a major advance for conservation enforcement.",
    date: "April 28, 2026",
    readTime: "4 min read",
    featured: false,
    tags: ["AI", "Environmental", "Conservation"],
    author: "Dr. James Adeyemi",
    authorRole: "Senior Research Fellow",
    authorInitials: "JA",
    authorColor: "#2eab5f",
  },
  {
    id: 7,
    category: "Publication",
    title:
      "Open Dataset: 15 Years of Arctic Sea Ice Thickness Released to Public",
    excerpt:
      "We are releasing our complete Arctic monitoring dataset — 15 years of high-resolution ice thickness measurements — as an open-access resource for the global research community.",
    date: "April 20, 2026",
    readTime: "2 min read",
    featured: false,
    tags: ["Climate", "Open Data", "Arctic"],
    author: "Dr. Elena Volkov",
    authorRole: "Senior Research Fellow",
    authorInitials: "EV",
    authorColor: "#60a5fa",
  },
  {
    id: 8,
    category: "Press Release",
    title:
      "Nexus Institute Receives $45M Grant from Global Health Innovation Fund",
    excerpt:
      "The funding will support a five-year program to develop and deploy AI-powered diagnostic tools in underserved communities across Africa and Southeast Asia.",
    date: "April 10, 2026",
    readTime: "3 min read",
    featured: false,
    tags: ["Funding", "Health", "AI"],
    author: "Nexus Institute",
    authorRole: "Communications",
    authorInitials: "NI",
    authorColor: "#f87171",
  },
];

export default function NewsClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return news.filter((n) => {
      const matchSearch =
        search === "" ||
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        n.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchCat = category === "All" || n.category === category;
      return matchSearch && matchCat;
    });
  }, [search, category]);

  const featured = filtered.filter((n) => n.featured);
  const rest = filtered.filter((n) => !n.featured);

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Page header */}
      <div className="py-12 border-b border-[#1a3d25] mb-10">
        <p className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-4">
          Latest Updates
        </p>
        <div
          className="flex flex-col md:flex-row md:items-end
                        justify-between gap-6"
        >
          <h1 className="font-display font-bold text-5xl text-[#e8f5ee] leading-tight">
            News &amp; <span className="text-[#2eab5f]">Events</span>
          </h1>
          <p className="text-[#8db99a] text-sm max-w-md leading-relaxed">
            Breakthroughs, publications, partnerships, and upcoming events from
            across the institute.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2
                           w-4 h-4 text-[#4d7a5e]"
        />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search news, events, announcements..."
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

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat] ?? Tag;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                          text-xs font-medium border transition-all duration-200
                          ${
                            category === cat
                              ? "bg-[#2eab5f]/15 text-[#2eab5f] border-[#2eab5f]/40"
                              : "bg-transparent text-[#4d7a5e] border-[#1a3d25] hover:border-[#2eab5f]/30 hover:text-[#8db99a]"
                          }`}
            >
              {cat !== "All" && <Icon className="w-3 h-3" />}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured articles */}
      {featured.length > 0 && (
        <div className="mb-8">
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-4"
          >
            Featured
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featured.map((item) => (
              <FeaturedCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* All articles */}
      {rest.length > 0 && (
        <div>
          <p
            className="text-xs font-mono text-[#4d7a5e] uppercase
                        tracking-wider mb-4"
          >
            {featured.length > 0 ? "More Stories" : "All Stories"} —{" "}
            <span className="text-[#2eab5f]">{filtered.length}</span> results
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <Newspaper className="w-10 h-10 text-[#1a3d25]" />
          <p className="text-[#4d7a5e] text-sm font-mono">
            No articles match your search
          </p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="text-xs text-[#2eab5f] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Featured Card ────────────────────────────────────────────────────────────
function FeaturedCard({ item }: { item: NewsItem }) {
  const color = categoryColors[item.category] ?? "#2eab5f";
  const CatIcon = categoryIcons[item.category] ?? Tag;

  return (
    <Link
      href={`/news/${item.id}`}
      className="group relative flex flex-col p-6 rounded-2xl
                 border border-[#1a3d25] bg-[#0a1a10]
                 hover:border-[#2eab5f]/40 hover:bg-[#0f2318]
                 transition-all duration-300 overflow-hidden"
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(to right, ${color}, transparent)`,
        }}
      />

      {/* Category */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="flex items-center gap-1.5 text-[10px] font-mono
                     tracking-widest uppercase px-2.5 py-1 rounded-full border"
          style={{
            backgroundColor: `${color}15`,
            color,
            borderColor: `${color}30`,
          }}
        >
          <CatIcon className="w-2.5 h-2.5" />
          {item.category}
        </span>
        <span className="text-[#4d7a5e] text-xs font-mono">{item.date}</span>
      </div>

      {/* Title */}
      <h3
        className="font-display font-bold text-[#e8f5ee] text-xl
                     leading-snug mb-3 flex-1 group-hover:text-white
                     transition-colors"
      >
        {item.title}
      </h3>

      {/* Excerpt */}
      <p
        className="text-[#4d7a5e] text-sm leading-relaxed mb-5
                    group-hover:text-[#8db99a] transition-colors duration-300"
      >
        {item.excerpt}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {item.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="border-[#1a3d25] text-[#4d7a5e] text-[10px]"
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-4
                      border-t border-[#1a3d25]"
      >
        {/* Author */}
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center
                       text-[10px] font-bold font-display shrink-0"
            style={{
              backgroundColor: `${item.authorColor}20`,
              color: item.authorColor,
            }}
          >
            {item.authorInitials}
          </div>
          <div>
            <p className="text-[#8db99a] text-xs font-medium leading-none">
              {item.author}
            </p>
            <p className="text-[#4d7a5e] text-[10px] font-mono leading-none mt-0.5">
              {item.readTime}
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

// ─── News Card ────────────────────────────────────────────────────────────────
function NewsCard({ item }: { item: NewsItem }) {
  const color = categoryColors[item.category] ?? "#2eab5f";
  const CatIcon = categoryIcons[item.category] ?? Tag;

  return (
    <Link
      href={`/news/${item.id}`}
      className="group flex flex-col p-5 rounded-2xl border border-[#1a3d25]
                 bg-[#0a1a10] hover:border-[#2eab5f]/30 hover:bg-[#0d1f12]
                 transition-all duration-200 overflow-hidden"
    >
      {/* Category + date */}
      <div className="flex items-center justify-between mb-3">
        <span
          className="flex items-center gap-1.5 text-[10px] font-mono
                     tracking-wider uppercase"
          style={{ color }}
        >
          <CatIcon className="w-2.5 h-2.5" />
          {item.category}
        </span>
        <span className="text-[#4d7a5e] text-[10px] font-mono">
          {item.date}
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-display font-semibold text-[#e8f5ee] text-sm
                     leading-snug mb-2 flex-1 group-hover:text-white
                     transition-colors line-clamp-3"
      >
        {item.title}
      </h3>

      {/* Excerpt */}
      <p
        className="text-[#4d7a5e] text-xs leading-relaxed mb-4
                    line-clamp-2 group-hover:text-[#8db99a]
                    transition-colors duration-300"
      >
        {item.excerpt}
      </p>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-3
                      border-t border-[#1a3d25] mt-auto"
      >
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-[#4d7a5e]" />
          <span className="text-[#4d7a5e] text-[10px] font-mono">
            {item.readTime}
          </span>
        </div>
        <ArrowUpRight
          className="w-3.5 h-3.5 text-[#1a3d25] group-hover:text-[#2eab5f]
                     transition-colors duration-200"
        />
      </div>
    </Link>
  );
}
