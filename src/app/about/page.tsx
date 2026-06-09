import AboutClient from "./AboutClient";

export const metadata = {
  title: "About — Nexus Institute",
  description:
    "Learn about Nexus Institute's mission, history, leadership, and global scientific impact.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050f0a] pt-24">
      <AboutClient />
    </main>
  );
}
