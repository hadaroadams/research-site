// import TeamClient from "./TeamClient";

import TeamClient from "./TeamClient";

export const metadata = {
  title: "Our Team — Nexus Institute",
  description:
    "Meet the world-class scientists, researchers, and innovators driving discovery at Nexus Institute.",
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#050f0a] pt-24">
      <TeamClient />
    </main>
  );
}
