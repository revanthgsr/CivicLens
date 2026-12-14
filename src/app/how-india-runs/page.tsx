import type { Metadata } from "next";
import { ThreePillarsInteractive } from "@/components/ThreePillarsInteractive";
import { WhoIsResponsibleLookup } from "@/components/WhoIsResponsibleLookup";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "The Big Picture — How India Runs",
  description:
    "Understand the three organs of the Indian state (Legislature, Executive, Judiciary) and who handles everyday civic issues across Union, State, and Local levels.",
};

export default function HowIndiaRunsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
          Module 01 • Start Here
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
          The Big Picture: How India Actually Runs
        </h1>
        <p className="text-base text-[#4A5568] leading-relaxed">
          India&apos;s Constitution doesn&apos;t give all power to one person or
          office. Power is split two ways: <strong>horizontally</strong> across
          three interdependent organs (Legislature, Executive, Judiciary), and{" "}
          <strong>vertically</strong> across three levels of government (Union,
          State, and Local).
        </p>
      </header>

      <ThreePillarsInteractive />

      <WhoIsResponsibleLookup />

      <SourceBridgeCard
        links={[
          {
            label: "Know India (Govt. Structure)",
            domain: "knowindia.india.gov.in",
            url: "https://knowindia.india.gov.in",
            note: "Official Government of India directory of Union ministries, states, and constitutional structure.",
          },
          {
            label: "IGOD (Government Web Directory)",
            domain: "igod.gov.in",
            url: "https://igod.gov.in",
            note: "Find official websites of every Union Ministry, State Department, and District administration.",
          },
          {
            label: "CPGRAMS Public Grievances",
            domain: "pgportal.gov.in",
            url: "https://pgportal.gov.in",
            note: "Official 24x7 portal to lodge and track complaints about public services.",
          },
        ]}
      />
    </div>
  );
}
