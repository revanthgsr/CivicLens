import type { Metadata } from "next";
import { INSTITUTION_PHOTOS } from "@/data/media";
import { InstitutionPhotoCard } from "@/components/InstitutionPhotoCard";
import { JudiciaryExplorer } from "@/components/JudiciaryExplorer";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "The Judiciary — Courts, Cases & Writs",
  description:
    "Explore India's court hierarchy from District Courts to the Supreme Court, see how Criminal (BNSS) and Civil (CPC) cases work without juries, and decode the 5 Writs.",
};

export default function JudiciaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Module 04 • The Judiciary
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
            The Judiciary: How Indian Courts Actually Work
          </h1>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Courts do two big jobs in India: they settle everyday disputes
            between citizens and punish crimes, <strong>and</strong> they act as
            the referee of the Constitution—stopping Parliament or police when
            either crosses your Fundamental Rights.
          </p>
        </div>

        <div className="lg:col-span-6">
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.supremeCourt}
            badge="Guardian of the Constitution"
          />
        </div>
      </header>

      <JudiciaryExplorer />

      <SourceBridgeCard
        title="Official Court & Case Research Portals"
        links={[
          {
            label: "eCourts India & NJDG",
            domain: "ecourts.gov.in",
            url: "https://ecourts.gov.in",
            note: "Track live District & High Court case statuses, hearing dates, and daily orders.",
          },
          {
            label: "India Code (Official Bare Acts)",
            domain: "indiacode.nic.in",
            url: "https://www.indiacode.nic.in",
            note: "Read the exact statutory text of BNS, BNSS, BSA, CPC, and all Central/State Acts.",
          },
          {
            label: "e-SCR (Supreme Court Reports)",
            domain: "digiscr.sci.gov.in",
            url: "https://digiscr.sci.gov.in",
            note: "Free official digital archive of Supreme Court judgments.",
          },
          {
            label: "Supreme Court Observer",
            domain: "scobserver.in",
            url: "https://scobserver.in",
            note: "Plain-English tracking of major ongoing Constitution Bench cases.",
          },
          {
            label: "Indian Kanoon",
            domain: "indiankanoon.org",
            url: "https://indiankanoon.org",
            note: "Search millions of Indian Supreme Court and High Court rulings for free.",
          },
          {
            label: "NALSA Free Legal Aid",
            domain: "nalsa.gov.in",
            url: "https://nalsa.gov.in",
            note: "Get free statutory legal representation via Helpline 15100.",
          },
        ]}
      />
    </div>
  );
}
