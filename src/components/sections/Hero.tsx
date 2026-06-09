"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FlaskConical,
  Globe,
  Users,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  { icon: FileText, value: "1,240+", label: "Publications" },
  { icon: FlaskConical, value: "87", label: "Active Projects" },
  { icon: Globe, value: "200+", label: "Global Partners" },
  { icon: Users, value: "340", label: "Researchers" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated particle grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Dots grid
    const SPACING = 40;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame += 0.008;

      const cols = Math.ceil(canvas.width / SPACING) + 1;
      const rows = Math.ceil(canvas.height / SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * SPACING;
          const y = j * SPACING;

          // Wave distortion
          const dist = Math.sqrt(
            Math.pow(x - canvas.width / 2, 2) +
              Math.pow(y - canvas.height / 2, 2),
          );
          const wave = Math.sin(dist * 0.012 - frame) * 0.5 + 0.5;

          const opacity = wave * 0.35;
          const radius = wave * 1.5 + 0.3;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(46, 171, 95, ${opacity})`;
          ctx.fill();
        }
      }

      // Subtle radial lines from center
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        const len = 280 + Math.sin(frame * 2 + a) * 40;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
        ctx.strokeStyle = `rgba(46, 171, 95, 0.04)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#050f0a]">
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Radial glow center */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[600px] rounded-full
                        bg-[#2eab5f]/8 blur-[120px]"
        />
        <div
          className="absolute top-1/3 left-1/4
                        w-[300px] h-[300px] rounded-full
                        bg-[#22d3ee]/5 blur-[100px]"
        />
      </div>

      {/* Top announcement bar */}
      <div className="relative z-10 flex justify-center pt-32 px-6">
        <Link href="/news">
          <Badge
            variant="outline"
            className="border-[#1a3d25] bg-[#0a1a10]/80 text-[#2eab5f]
                       hover:bg-[#0f2318] transition-colors duration-200
                       px-4 py-1.5 text-xs font-mono tracking-wider cursor-pointer
                       flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2eab5f] animate-pulse" />
            NEW PUBLICATION — Neural Scaling Laws in Climate Prediction
            <ArrowRight className="w-3 h-3" />
          </Badge>
        </Link>
      </div>

      {/* Main content */}
      <div
        className="relative z-10 flex-1 flex flex-col items-center justify-center
                      text-center px-6 py-16 max-w-5xl mx-auto w-full"
      >
        {/* Eyebrow */}
        <p
          className="font-mono text-[#2eab5f] text-xs tracking-[0.3em] uppercase mb-6
                      opacity-0 animate-[fadeUp_0.6s_ease_0.2s_forwards]"
        >
          Scientific Research Institution
        </p>

        {/* Headline */}
        <h1
          className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]
                     leading-[1.05] tracking-tight mb-6 text-[#e8f5ee]
                     opacity-0 animate-[fadeUp_0.6s_ease_0.4s_forwards]"
        >
          Advancing{" "}
          <span className="relative inline-block">
            <span className="text-[#2eab5f]">Human</span>
          </span>{" "}
          <br className="hidden sm:block" />
          Knowledge
        </h1>

        {/* Sub headline */}
        <p
          className="text-[#8db99a] text-lg sm:text-xl max-w-2xl leading-relaxed mb-10
                     opacity-0 animate-[fadeUp_0.6s_ease_0.6s_forwards]"
        >
          Nexus Institute drives global scientific progress through rigorous
          research, cross-disciplinary collaboration, and a relentless
          commitment to discovery that transforms the world.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 mb-20
                     opacity-0 animate-[fadeUp_0.6s_ease_0.8s_forwards]"
        >
          <Button
            size="lg"
            className="bg-[#2eab5f] hover:bg-[#22904e] text-[#050f0a] font-semibold
                       px-8 h-12 text-base shadow-xl shadow-[#2eab5f]/25
                       transition-all duration-200 hover:shadow-[#2eab5f]/40
                       hover:-translate-y-0.5 group"
            asChild
          >
            <Link href="/research">
              Explore Research
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-[#1a3d25] bg-transparent text-[#8db99a]
                       hover:bg-[#0a1a10] hover:text-[#e8f5ee] hover:border-[#2eab5f]/50
                       px-8 h-12 text-base transition-all duration-200"
            asChild
          >
            <Link href="/publications">Browse Publications</Link>
          </Button>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px w-full max-w-3xl
                     rounded-2xl overflow-hidden border border-[#1a3d25]
                     bg-[#1a3d25] opacity-0 animate-[fadeUp_0.6s_ease_1s_forwards]"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-2
                         bg-[#050f0a] hover:bg-[#0a1a10] transition-colors duration-300
                         py-6 px-4 group"
            >
              <Icon
                className="w-4 h-4 text-[#2eab5f] group-hover:scale-110
                               transition-transform duration-200"
              />
              <span className="font-display font-bold text-2xl text-[#e8f5ee]">
                {value}
              </span>
              <span className="text-[#4d7a5e] text-xs font-mono tracking-wide uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="relative z-10 flex justify-center pb-8
                      opacity-0 animate-[fadeIn_1s_ease_1.4s_forwards]"
      >
        <div className="flex flex-col items-center gap-2 text-[#4d7a5e]">
          <span className="text-xs font-mono tracking-widest uppercase">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
