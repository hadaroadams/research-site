import { Suspense } from "react";
import PublicationsClient from "./PublicationsClient";
// import PublicationsClient from "./PublicationsClient";

export const metadata = {
  title: "Publications — Nexus Institute",
  description:
    "Browse our full library of research papers, journals, whitepapers, and technical reports.",
};

export default function PublicationsPage() {
  return (
    <main className="min-h-screen bg-[#050f0a] pt-24">
      <Suspense>
        <PublicationsClient />
      </Suspense>
    </main>
  );
}
