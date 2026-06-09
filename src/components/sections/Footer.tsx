"use client";

import Link from "next/link";
import {
  Microscope,
  Mail,
  MapPin,
  Phone,
  //   Twitter,
  //   Linkedin,
  //   Github,
  //   Youtube,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const footerLinks = [
  {
    heading: "Research",
    links: [
      { label: "Artificial Intelligence", href: "/research/ai" },
      { label: "Biotechnology", href: "/research/biotech" },
      { label: "Climate Science", href: "/research/climate" },
      { label: "Health Research", href: "/research/health" },
      { label: "Data Science", href: "/research/data" },
      { label: "Robotics", href: "/research/robotics" },
    ],
  },
  {
    heading: "Institution",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Projects", href: "/projects" },
      { label: "News & Events", href: "/news" },
      { label: "Collaborations", href: "/collaborations" },
      { label: "Media Gallery", href: "/media" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Publications Library", href: "/publications" },
      { label: "Research Datasets", href: "/datasets" },
      { label: "Technical Reports", href: "/reports" },
      { label: "Open Access Papers", href: "/open-access" },
      {
        label: "GitHub Repository",
        href: "https://github.com",
        external: true,
      },
      { label: "Research Portal", href: "/portal" },
    ],
  },
];

// const socials = [
//   { icon: Twitter, href: "#", label: "Twitter" },
//   { icon: Linkedin, href: "#", label: "LinkedIn" },
//   { icon: Github, href: "#", label: "GitHub" },
//   { icon: Youtube, href: "#", label: "YouTube" },
// ];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#030a06] border-t border-[#1a3d25] overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2
                      w-[800px] h-[300px] rounded-full
                      bg-[#2eab5f]/4 blur-[120px] pointer-events-none"
      />

      {/* Top section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column — takes 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div
                className="w-8 h-8 rounded-lg bg-[#2eab5f] flex items-center
                              justify-center group-hover:bg-[#22904e]
                              transition-colors duration-200"
              >
                <Microscope className="w-4 h-4 text-[#050f0a]" />
              </div>
              <span
                className="font-display font-bold text-lg tracking-tight
                               text-[#e8f5ee]"
              >
                Nexus<span className="text-[#2eab5f]">Institute</span>
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-[#4d7a5e] text-sm leading-relaxed max-w-xs">
              Advancing human knowledge through rigorous scientific research,
              cross-disciplinary collaboration, and a relentless commitment to
              discovery.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-3">
              {[
                { icon: MapPin, text: "1 Research Drive, Geneva, Switzerland" },
                { icon: Mail, text: "contact@nexusinstitute.org" },
                { icon: Phone, text: "+41 22 000 0000" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <Icon className="w-3.5 h-3.5 text-[#2eab5f] mt-0.5 shrink-0" />
                  <span className="text-[#4d7a5e] text-xs leading-relaxed">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Socials */}
            {/* <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-[#1a3d25]
                             flex items-center justify-center
                             text-[#4d7a5e] hover:text-[#e8f5ee]
                             hover:border-[#2eab5f]/40 hover:bg-[#0a1a10]
                             transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div> */}
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <h4
                className="font-mono text-[#e8f5ee] text-xs tracking-[0.2em]
                             uppercase font-medium"
              >
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={
                        "external" in link && link.external
                          ? "_blank"
                          : undefined
                      }
                      className="group flex items-center gap-1 text-xs text-[#4d7a5e]
                                 hover:text-[#8db99a] transition-colors duration-200"
                    >
                      {link.label}
                      {"external" in link && link.external && (
                        <ArrowUpRight
                          className="w-2.5 h-2.5 opacity-0
                                                  group-hover:opacity-100
                                                  transition-opacity"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter strip */}
      <div className="relative z-10 border-t border-[#1a3d25]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center
                          justify-between gap-6"
          >
            <div>
              <p className="font-display font-semibold text-[#e8f5ee] text-sm mb-1">
                Stay updated with our research
              </p>
              <p className="text-[#4d7a5e] text-xs">
                Monthly digest of publications, breakthroughs, and events.
              </p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Input
                type="email"
                placeholder="your@email.com"
                className="bg-[#0a1a10] border-[#1a3d25] text-[#e8f5ee]
                           placeholder:text-[#4d7a5e] focus:border-[#2eab5f]/50
                           text-sm h-9 w-full sm:w-64"
              />
              <Button
                size="sm"
                className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a]
                           font-semibold h-9 px-4 shrink-0"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-[#1a3d25]">
        <div
          className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row
                        items-center justify-between gap-4"
        >
          <p className="text-[#4d7a5e] text-xs font-mono">
            © 2026 Nexus Institute. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[#4d7a5e] text-xs hover:text-[#8db99a]
                           transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg border border-[#1a3d25]
                       flex items-center justify-center
                       text-[#4d7a5e] hover:text-[#e8f5ee]
                       hover:border-[#2eab5f]/40 hover:bg-[#0a1a10]
                       transition-all duration-200"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
