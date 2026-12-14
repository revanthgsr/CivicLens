import type { Metadata } from "next";
import { INSTITUTION_PHOTOS } from "@/data/media";
import { InstitutionPhotoCard } from "@/components/InstitutionPhotoCard";
import { ExecutiveExplorer } from "@/components/ExecutiveExplorer";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "The Executive — Ministers, IAS/IPS & Rules",
  description:
    "How the Political Executive (President, PM, CM) and Permanent Executive (IAS, IPS, District Collectors) enforce Indian laws and run public services.",
};

export default function ExecutivePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Module 03 • The Executive
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
            The Executive: Who Actually Runs the Country Every Day
          </h1>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Passing a law in Parliament means nothing until someone enforces it,
            builds the portal, collects taxes, or manages police and hospitals.
            That day-to-day engine is <strong>The Executive</strong>—led
            constitutionally by the <strong>President</strong>, politically by the{" "}
            <strong>Prime Minister &amp; Chief Ministers</strong>, and
            operationally by India&apos;s permanent civil services.
          </p>
        </div>

        <div className="lg:col-span-6">
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.rashtrapatiBhavan}
            badge="Constitutional Head of Executive"
          />
        </div>
      </header>

      <ExecutiveExplorer />

      <SourceBridgeCard
        title="Official Executive & Citizen Service Portals"
        links={[
          {
            label: "e-Gazette of India",
            domain: "egazette.gov.in",
            url: "https://egazette.gov.in",
            note: "Official Gazette where new Acts, Rules, and enforcement dates are published.",
          },
          {
            label: "myScheme (Welfare Schemes)",
            domain: "myscheme.gov.in",
            url: "https://www.myscheme.gov.in",
            note: "Search Central & State schemes by your age, income, and eligibility.",
          },
          {
            label: "CPGRAMS Public Grievances",
            domain: "pgportal.gov.in",
            url: "https://pgportal.gov.in",
            note: "File and track complaints against government departments.",
          },
          {
            label: "RTI Online",
            domain: "rtionline.gov.in",
            url: "https://rtionline.gov.in",
            note: "Request official government records and files for ₹10.",
          },
          {
            label: "Open Government Data (data.gov.in)",
            domain: "data.gov.in",
            url: "https://data.gov.in",
            note: "Explore public datasets published by Union and State ministries.",
          },
        ]}
      />
    </div>
  );
}
