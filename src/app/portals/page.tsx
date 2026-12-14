import type { Metadata } from "next";
import { PortalsAndGlossaryExplorer } from "@/components/PortalsAndGlossaryExplorer";

export const metadata: Metadata = {
  title: "Official Portals Hub & Legal Glossary",
  description:
    "Verified directory of official Indian government (.gov.in) portals and trusted civic-tech tools, plus a plain-English beginner legal glossary.",
};

export default function PortalsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
          Module 07 • Portals &amp; Glossary
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
          Where to Go Next: Official Portals &amp; Legal Glossary
        </h1>
        <p className="text-base text-[#4A5568] leading-relaxed">
          India already has remarkable digital public infrastructure—from
          watching Parliament on <strong>Digital Sansad</strong> to filing an{" "}
          <strong>RTI</strong> or reading judgments on <strong>e-SCR</strong>{" "}
          and <strong>Indian Kanoon</strong>. Here is the clean map connecting
          every portal, followed by a jargon-free glossary.
        </p>
      </header>

      <PortalsAndGlossaryExplorer />
    </div>
  );
}
