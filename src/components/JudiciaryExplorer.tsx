"use client";

import { useState } from "react";
import { Gavel, Scale, Shield, Tv } from "lucide-react";
import {
  CIVIL_CASE_STAGES,
  COURT_PYRAMID,
  CRIMINAL_CASE_STAGES,
  FIVE_WRITS,
} from "@/data/executive-judiciary";

export function JudiciaryExplorer() {
  const [caseTab, setCaseTab] = useState<"criminal" | "civil">("criminal");
  const [selectedWritIdx, setSelectedWritIdx] = useState(0);

  const stages =
    caseTab === "criminal" ? CRIMINAL_CASE_STAGES : CIVIL_CASE_STAGES;
  const activeWrit = FIVE_WRITS[selectedWritIdx];

  return (
    <div className="space-y-10">
      {/* Court Pyramid */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Single Integrated Hierarchy
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
            The Indian Court Pyramid
          </h2>
          <p className="text-sm text-[#4A5568] mt-1 max-w-3xl">
            Unlike the US (which has separate federal and state court systems),
            India has <strong>one integrated pyramid</strong>: one Supreme Court
            at the top, 25 High Courts in the middle, and District/Subordinate
            Courts where almost every case begins.
          </p>
        </div>

        <div className="space-y-3">
          {COURT_PYRAMID.map((tier) => (
            <div
              key={tier.level}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 sm:p-5 grid gap-4 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="font-code text-xs font-semibold text-[#0F766E]">
                  TIER 0{tier.level}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F1D3A]">
                  {tier.name}
                </h3>
                <p className="text-xs font-medium text-[#4A5568]">{tier.count}</p>
                <p className="text-xs text-[#64748B]">{tier.where}</p>
              </div>
              <div className="md:col-span-4 text-sm text-[#334155] leading-relaxed">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  What They Hear
                </p>
                {tier.whatTheyHear}
              </div>
              <div className="md:col-span-4 rounded-xl bg-white border border-[#E5DFD3] p-3.5 text-xs sm:text-sm text-[#0F1D3A] leading-relaxed">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
                  Key Power
                </p>
                {tier.powerHighlight}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* US TV Shows vs Real Indian Courts */}
      <div className="rounded-2xl border border-[#D7E4E0] bg-[#F0FDFA] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-[#0F766E]">
          <Tv className="h-5 w-5" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F1D3A]">
            Reality Check: Indian Courts vs. US Law Shows (Daredevil / Better Call Saul)
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3 text-sm text-[#334155]">
          <div className="rounded-xl bg-white border border-[#D7E4E0] p-4 space-y-1">
            <h3 className="font-semibold text-[#0F1D3A]">No Juries in India</h3>
            <p className="text-xs leading-relaxed text-[#4A5568]">
              India abolished jury trials decades ago. There are no dramatic
              speeches to 12 laypeople—everything is argued before a trained{" "}
              <strong>Judge</strong> who writes reasoned verdicts.
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#D7E4E0] p-4 space-y-1">
            <h3 className="font-semibold text-[#0F1D3A]">Bare Acts First</h3>
            <p className="text-xs leading-relaxed text-[#4A5568]">
              Indian law is heavily codified into written statutes (BNS, BNSS,
              CPC, Contract Act). Lawyers start from exact section words in a{" "}
              <strong>Bare Act</strong>, then cite multi-volume Commentaries.
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#D7E4E0] p-4 space-y-1">
            <h3 className="font-semibold text-[#0F1D3A]">Binding Precedents</h3>
            <p className="text-xs leading-relaxed text-[#4A5568]">
              Under Article 141, when the Supreme Court interprets a section,
              that interpretation binds every High Court and trial judge across
              India (<em>stare decisis</em>).
            </p>
          </div>
        </div>
      </div>

      {/* Criminal vs Civil Case Flow */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              How a Case Actually Moves
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F1D3A] mt-1">
              Criminal Case (BNSS) vs. Civil Case (CPC)
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2EEE6] p-1">
            <button
              type="button"
              onClick={() => setCaseTab("criminal")}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition inline-flex items-center gap-1.5 ${
                caseTab === "criminal"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#334155] hover:text-[#0F1D3A]"
              }`}
            >
              <Gavel className="h-4 w-4" />
              Criminal Case (State vs. Accused)
            </button>
            <button
              type="button"
              onClick={() => setCaseTab("civil")}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition inline-flex items-center gap-1.5 ${
                caseTab === "civil"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#334155] hover:text-[#0F1D3A]"
              }`}
            >
              <Scale className="h-4 w-4" />
              Civil Case (Citizen vs. Party)
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-5">
          {stages.map((st) => (
            <div
              key={st.step}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-2"
            >
              <span className="font-code text-xs font-semibold text-[#0F766E]">
                STAGE 0{st.step}
              </span>
              <h3 className="font-semibold text-sm text-[#0F1D3A]">
                {st.stage}
              </h3>
              <p className="text-xs text-[#4A5568] leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Five Writs & PIL */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            <Shield className="h-3.5 w-3.5" />
            <span>Constitutional Superpowers for Citizens (Articles 32 &amp; 226)</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F1D3A]">
            The 5 Writs &amp; Public Interest Litigation (PIL)
          </h2>
          <p className="text-sm text-[#4A5568] max-w-3xl">
            Click any Writ below to decode its Latin name into plain English.
            And through a <strong>PIL</strong>, any public-spirited citizen can
            approach a High Court or Supreme Court on behalf of people who cannot
            reach court themselves.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FIVE_WRITS.map((w, idx) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setSelectedWritIdx(idx)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                idx === selectedWritIdx
                  ? "bg-[#0F1D3A] text-white"
                  : "bg-[#F2EEE6] text-[#334155] hover:bg-[#E5DFD3]"
              }`}
            >
              {w.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
                {activeWrit.name}
              </h3>
              <span className="font-code text-xs rounded-full bg-white border border-[#E5DFD3] px-3 py-0.5 text-[#0F766E]">
                Literal: &ldquo;{activeWrit.literalMeaning}&rdquo;
              </span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              {activeWrit.plainEnglish}
            </p>
          </div>
          <div className="md:col-span-5 rounded-xl bg-white border border-[#E5DFD3] p-4 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Real-World Example
            </p>
            <p className="text-xs sm:text-sm text-[#0F1D3A] leading-relaxed">
              {activeWrit.example}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
