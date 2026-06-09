import NewsClient from "./NewsClient";

export const metadata = {
  title: "News & Events — Nexus Institute",
  description:
    "Latest research breakthroughs, announcements, events, and press releases from Nexus Institute.",
};

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-[#050f0a] pt-24">
      <NewsClient />
    </main>
  );
}
