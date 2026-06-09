import ResearchClient from "./ResearchClient";

export const metadata = {
  title: "Research Areas — Nexus Institute",
  description:
    "Explore our eight core scientific disciplines driving global research and innovation.",
};

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#050f0a] pt-24">
      <ResearchClient />
    </main>
  );
}
//
