import type { Metadata } from "next";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { EverydayRightsExplorer } from "@/components/EverydayRightsExplorer";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "Everyday Rights ('What If...')",
  description:
    "Plain-English checklists for Indian citizens: Police & FIR rights under BNSS 2023, RTI requests, Consumer rights, Rent agreements, Cybercrime 1930, and Free Legal Aid.",
};

export default function EverydayLawPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <header className="max-w-3xl space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Module 06 • Practical Citizen Checklists
          </span>
          <span className="font-code text-[11px] rounded-full bg-[#0F766E]/10 text-[#0F766E] px-2.5 py-0.5 font-semibold">
            Updated for BNS &amp; BNSS (2024)
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
          Everyday Rights: &ldquo;What Should I Know If...&rdquo;
        </h1>
        <p className="text-base text-[#4A5568] leading-relaxed">
          Knowing the Constitution is empowering—but knowing what to do when a
          police station refuses an FIR, an online order cheats you, or a UPI
          scam hits your bank is where legal awareness protects your freedom.
        </p>
      </header>

      <DisclaimerBanner />

      <EverydayRightsExplorer />

      <SourceBridgeCard
        title="Free Legal Aid & Deeper Plain-English Law Guides"
        links={[
          {
            label: "Nyaaya (Everyday Law Explainers)",
            domain: "nyaaya.org",
            url: "https://nyaaya.org",
            note: "Detailed plain-English guides on family, labour, housing, and criminal law across Indian states.",
          },
          {
            label: "NALSA (Free Legal Services — 15100)",
            domain: "nalsa.gov.in",
            url: "https://nalsa.gov.in",
            note: "Free statutory legal aid, panel lawyers, and Lok Adalat services.",
          },
          {
            label: "Tele-Law (Pre-Litigation Advice)",
            domain: "tele-law.in",
            url: "https://www.tele-law.in",
            note: "Connect with panel lawyers via video through Common Service Centres.",
          },
        ]}
      />
    </div>
  );
}
