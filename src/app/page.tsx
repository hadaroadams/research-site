import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Hero from "@/components/sections/Hero";
import ResearchAreas from "@/components/sections/ResearchAreas";
import Publications from "@/components/sections/Publications";
import Team from "@/components/sections/Team";
import NewsAndPartners from "@/components/sections/NewsAndPartners";

export default function Home() {
  return (
    <main>
      <Hero />
      <ResearchAreas />
      <Publications />
      <Team />
      <NewsAndPartners />
    </main>
  );
}
