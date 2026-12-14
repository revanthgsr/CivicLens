import type { Metadata } from "next";
import { INSTITUTION_PHOTOS } from "@/data/media";
import { InstitutionPhotoCard } from "@/components/InstitutionPhotoCard";
import { InteractivePreamble } from "@/components/InteractivePreamble";
import { ConstitutionExplorer } from "@/components/ConstitutionExplorer";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "Constitution & Landmark Cases",
  description:
    "Interactive Indian Constitution explorer: click any Preamble word, browse Fundamental Rights and Duties, read landmark Supreme Court stories, and search key Articles.",
};

export default function ConstitutionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            Module 05 • The Supreme Law of India
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
            The Constitution of India &amp; Your Fundamental Rights
          </h1>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Every law passed by Parliament, every police rule, and every court
            order must obey the Constitution of India. Explore its opening
            promise (the Preamble), your enforceable rights, and the landmark
            court cases that gave those words real teeth.
          </p>
        </div>

        <div className="lg:col-span-6">
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.constituentAssembly}
            badge="Archival Photo • 1950"
          />
        </div>
      </header>

      <InteractivePreamble />

      <ConstitutionExplorer />

      <SourceBridgeCard
        title="Read the Full Constitution & Original Assembly Debates"
        links={[
          {
            label: "Constitution of India (CLPR)",
            domain: "constitutionofindia.net",
            url: "https://www.constitutionofindia.net",
            note: "Read the annotated Constitution and searchable 1946–1949 Constituent Assembly Debates.",
          },
          {
            label: "Legislative Dept. Official Text",
            domain: "legislative.gov.in",
            url: "https://legislative.gov.in/constitution-of-india/",
            note: "Download official up-to-date Constitution PDFs in English, Hindi, and regional languages.",
          },
          {
            label: "Supreme Court Observer",
            domain: "scobserver.in",
            url: "https://scobserver.in",
            note: "Follow ongoing constitutional bench cases shaping rights today.",
          },
        ]}
      />
    </div>
  );
}
