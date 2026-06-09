"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Research",
    href: "/research",
    children: [
      { label: "Artificial Intelligence", href: "/research/ai" },
      { label: "Biotechnology", href: "/research/biotech" },
      { label: "Climate Science", href: "/research/climate" },
      { label: "Health Research", href: "/research/health" },
      { label: "Data Science", href: "/research/data" },
      { label: "Robotics", href: "/research/robotics" },
    ],
  },
  { label: "Publications", href: "/publications" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "News", href: "/news" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#050f0a]/90 backdrop-blur-md border-b border-[#1a3d25] py-3"
          : "bg-transparent py-5",
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg bg-[#2eab5f] flex items-center justify-center
                          group-hover:bg-[#22904e] transition-colors duration-200"
          >
            <Microscope className="w-4 h-4 text-[#050f0a]" />
          </div>
          <span className="font-display font-700 text-lg tracking-tight text-[#e8f5ee]">
            Nexus<span className="text-[#2eab5f]">Institute</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label} className="relative">
              {link.children ? (
                <div
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium",
                      "text-[#8db99a] hover:text-[#e8f5ee] hover:bg-[#0a1a10]",
                      "transition-all duration-200",
                      activeDropdown === link.label &&
                        "text-[#e8f5ee] bg-[#0a1a10]",
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        activeDropdown === link.label && "rotate-180",
                      )}
                    />
                  </button>

                  {/* Dropdown */}
                  {activeDropdown === link.label && (
                    <div
                      className="absolute top-full left-0 mt-1 w-52 rounded-xl
                                    bg-[#0a1a10] border border-[#1a3d25]
                                    shadow-xl shadow-black/40 overflow-hidden
                                    animate-in fade-in-0 slide-in-from-top-2 duration-150"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-[#8db99a]
                                     hover:text-[#e8f5ee] hover:bg-[#0f2318]
                                     transition-colors duration-150"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={link.href}
                  className="block px-4 py-2 rounded-lg text-sm font-medium
                             text-[#8db99a] hover:text-[#e8f5ee] hover:bg-[#0a1a10]
                             transition-all duration-200"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-[#8db99a] hover:text-[#e8f5ee] hover:bg-[#0a1a10]"
            asChild
          >
            <Link href="/contact">Contact</Link>
          </Button>
          <Button
            size="sm"
            className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                       font-semibold px-5 shadow-lg shadow-[#2eab5f]/20
                       transition-all duration-200"
            asChild
          >
            <Link href="/publications">View Research</Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              className="lg:hidden p-2 rounded-lg text-[#8db99a]
                               hover:text-[#e8f5ee] hover:bg-[#0a1a10]
                               transition-colors duration-200"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-80 bg-[#050f0a] border-l border-[#1a3d25] p-0"
          >
            <div className="flex flex-col h-full">
              {/* Mobile header */}
              <div className="flex items-center gap-2.5 px-6 py-5 border-b border-[#1a3d25]">
                <div className="w-7 h-7 rounded-lg bg-[#2eab5f] flex items-center justify-center">
                  <Microscope className="w-3.5 h-3.5 text-[#050f0a]" />
                </div>
                <span className="font-display font-bold text-base text-[#e8f5ee]">
                  Nexus<span className="text-[#2eab5f]">Institute</span>
                </span>
              </div>

              {/* Mobile links */}
              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-lg text-sm font-medium
                                 text-[#8db99a] hover:text-[#e8f5ee] hover:bg-[#0a1a10]
                                 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="ml-4 mt-1 space-y-1 border-l border-[#1a3d25] pl-4">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-xs
                                       text-[#4d7a5e] hover:text-[#8db99a]
                                       hover:bg-[#0a1a10] transition-colors duration-200"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="px-4 py-5 border-t border-[#1a3d25] space-y-3">
                <Button
                  variant="outline"
                  className="w-full border-[#1a3d25] text-[#8db99a]
                             hover:bg-[#0a1a10] hover:text-[#e8f5ee]"
                  asChild
                >
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    Contact Us
                  </Link>
                </Button>
                <Button
                  className="w-full bg-[#2eab5f] hover:bg-[#22904e]
                             text-[#050f0a] font-semibold"
                  asChild
                >
                  <Link
                    href="/publications"
                    onClick={() => setMobileOpen(false)}
                  >
                    View Research
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
