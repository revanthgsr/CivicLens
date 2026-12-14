import type { Metadata } from "next";
import { ExternalLink, Tv, Landmark, HelpCircle } from "lucide-react";
import { INSTITUTION_PHOTOS } from "@/data/media";
import {
  PARLIAMENT_ACTIVITIES,
  REPRESENTATIVE_COMPARISON,
} from "@/data/parliament";
import { InstitutionPhotoCard } from "@/components/InstitutionPhotoCard";
import { ChamberSwitcher } from "@/components/ChamberSwitcher";
import { BillToLawStepper } from "@/components/BillToLawStepper";
import { SourceBridgeCard } from "@/components/SourceBridgeCard";

export const metadata: Metadata = {
  title: "Inside Parliament — Visual Tour",
  description:
    "See India's New Parliament Building vs. Samvidhan Sadan, step inside Lok Sabha and Rajya Sabha chambers, understand MP vs. MLA, and trace how a Bill becomes an Act.",
};

export default function ParliamentPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
          Module 02 • The Legislature (Flagship Visual Tour)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D3A]">
          Inside India&apos;s Parliament: Where Laws Are Actually Debated
        </h1>
        <p className="text-base text-[#4A5568] leading-relaxed">
          School textbooks mention &ldquo;Lok Sabha&rdquo; and &ldquo;Rajya Sabha&rdquo;
          as abstract words. Here is what the real buildings look like, whether the
          new Parliament is in use, what MPs actually discuss inside, and where
          MLAs sit instead.
        </p>
      </header>

      {/* Old vs New Parliament */}
      <section className="space-y-6">
        <div className="rounded-2xl border border-[#E5DFD3] bg-[#FFFBEB] p-5 flex items-start gap-3">
          <HelpCircle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" />
          <div className="text-sm text-[#78350F] space-y-1">
            <p className="font-semibold">
              Quick Answer: Is India&apos;s New Parliament Building in use right now?
            </p>
            <p className="leading-relaxed">
              <strong>Yes.</strong> The triangular New Parliament Building was
              inaugurated in May 2023 and officially became the active seat of
              both Lok Sabha and Rajya Sabha on{" "}
              <strong>September 19, 2023</strong>. The older circular building
              right next door was officially renamed{" "}
              <strong>Samvidhan Sadan</strong> (Constitution House) and is
              preserved as a democratic heritage landmark.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.newParliament}
            badge="Active Parliament • Since Sept 2023"
          />
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.newAndOldParliament}
            badge="New Building + Samvidhan Sadan"
          />
        </div>
      </section>

      {/* Interactive Chamber Switcher */}
      <ChamberSwitcher />

      {/* Where Do MLAs Sit? MP vs MLA vs Corporator */}
      <section className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <InstitutionPhotoCard
              photo={INSTITUTION_PHOTOS.vidhanaSoudha}
              badge="State Legislature Example"
              aspectClass="aspect-[16/10]"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <Landmark className="h-3.5 w-3.5" />
              <span>Clearing Up the Biggest Beginner Confusion</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A]">
              MP vs. MLA vs. Municipal Corporator: Who Sits Where?
            </h2>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Only <strong>MPs</strong> sit in New Delhi&apos;s Parliament.{" "}
              <strong>MLAs</strong> (Members of Legislative Assembly) sit in
              each State&apos;s own <strong>Vidhan Sabha</strong> in the state
              capital—and your city Corporator or village Sarpanch handles your
              neighbourhood locally.
            </p>

            <div className="space-y-3">
              {REPRESENTATIVE_COMPARISON.map((rep) => (
                <div
                  key={rep.role}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#0F1D3A]">
                      {rep.role}{" "}
                      <span className="text-sm font-normal text-[#4A5568]">
                        ({rep.fullForm})
                      </span>
                    </h3>
                    <span className="font-code text-[11px] rounded-md bg-white border border-[#E5DFD3] px-2 py-0.5 text-[#0F1D3A]">
                      {rep.whereTheySit.split("(")[0].trim()}
                    </span>
                  </div>
                  <p className="text-xs text-[#334155]">
                    <strong>Sits at:</strong> {rep.whereTheySit}
                  </p>
                  <p className="text-xs text-[#334155]">
                    <strong>Controls:</strong> {rep.whatTheyControl}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    <strong>Example:</strong> {rep.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Inside Daily? */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Inside a Parliamentary Sitting Day
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              What Is Actually Discussed Inside the Chambers?
            </h2>
          </div>
          <a
            href="https://www.youtube.com/@SansadTV"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C85A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AD4B10] transition"
          >
            <Tv className="h-4 w-4" />
            Watch Real Sessions on Sansad TV
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PARLIAMENT_ACTIVITIES.map((act) => (
            <div
              key={act.name}
              className="rounded-2xl border border-[#E5DFD3] bg-white p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#0F1D3A]">
                  {act.name}
                </h3>
                <span className="font-code text-[11px] rounded-full bg-[#F2EEE6] px-2.5 py-0.5 text-[#334155]">
                  {act.timing}
                </span>
              </div>
              <p className="text-sm text-[#4A5568] leading-relaxed">
                {act.whatHappens}
              </p>
              <p className="text-xs text-[#0F766E] font-medium pt-1">
                Why it matters: {act.whyWatch}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Bill to Law Stepper */}
      <BillToLawStepper />

      <SourceBridgeCard
        title="Follow Real Parliament & State Assemblies Live"
        links={[
          {
            label: "Digital Sansad (Parliament Portal)",
            domain: "sansad.in",
            url: "https://sansad.in",
            note: "Official agendas, live Bill texts, MP profiles, and Questions & Answers.",
          },
          {
            label: "PRS Legislative Research",
            domain: "prsindia.org",
            url: "https://prsindia.org",
            note: "Plain-English Bill summaries, Budget breakdowns, and MP attendance stats.",
          },
          {
            label: "Civis (Comment on Draft Laws)",
            domain: "civis.vote",
            url: "https://www.civis.vote",
            note: "Read plain-language summaries of upcoming government drafts and submit citizen feedback.",
          },
          {
            label: "MyNeta (Know Your MP / MLA)",
            domain: "myneta.info",
            url: "https://myneta.info",
            note: "Check your MP or MLA's declared assets, education, and criminal case affidavits.",
          },
          {
            label: "NeVA (State Assemblies)",
            domain: "neva.gov.in",
            url: "https://neva.gov.in",
            note: "Paperless portal tracking State Vidhan Sabha proceedings across India.",
          },
          {
            label: "Parliament Digital Library",
            domain: "elibrary.sansad.in",
            url: "https://elibrary.sansad.in",
            note: "Historical debates and committee reports going back to pre-Independence assemblies.",
          },
        ]}
      />
    </div>
  );
}
