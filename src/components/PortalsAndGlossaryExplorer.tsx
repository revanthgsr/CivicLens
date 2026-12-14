"use client";

import { useMemo, useState } from "react";
import { BookMarked, ExternalLink, Globe, Search } from "lucide-react";
import {
  LEGAL_GLOSSARY,
  OFFICIAL_PORTALS,
  type PortalPillar,
  type PortalType,
} from "@/data/portals";

const PILLARS: (PortalPillar | "All")[] = [
  "All",
  "Constitution",
  "Legislature",
  "Executive",
  "Judiciary",
  "Everyday Citizen",
];

export function PortalsAndGlossaryExplorer() {
  const [pillarFilter, setPillarFilter] = useState<PortalPillar | "All">("All");
  const [typeFilter, setTypeFilter] = useState<PortalType | "All">("All");
  const [portalQuery, setPortalQuery] = useState("");
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const filteredPortals = useMemo(() => {
    const q = portalQuery.trim().toLowerCase();
    return OFFICIAL_PORTALS.filter((p) => {
      const matchPillar = pillarFilter === "All" || p.pillar === pillarFilter;
      const matchType = typeFilter === "All" || p.type === typeFilter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchPillar && matchType && matchQuery;
    });
  }, [pillarFilter, typeFilter, portalQuery]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return LEGAL_GLOSSARY.filter(
      (g) =>
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <div className="space-y-14">
      {/* Official Portals Hub */}
      <section className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <Globe className="h-3.5 w-3.5" />
              <span>Verified Directory ({filteredPortals.length} portals)</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              Official Government &amp; Civic-Tech Portals
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={portalQuery}
              onChange={(e) => setPortalQuery(e.target.value)}
              placeholder="Filter portals: RTI, Bills, eCourts..."
              className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] pl-9 pr-3 py-2 text-sm text-[#0F1D3A] focus:outline-none focus:border-[#0F1D3A]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {PILLARS.map((pl) => (
              <button
                key={pl}
                type="button"
                onClick={() => setPillarFilter(pl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  pillarFilter === pl
                    ? "bg-[#0F1D3A] text-white"
                    : "bg-[#F2EEE6] text-[#334155] hover:bg-[#E5DFD3]"
                }`}
              >
                {pl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["All", "Official Government", "Independent Civic-Tech"] as const).map(
              (tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    typeFilter === tp
                      ? "border-[#C85A17] bg-[#C85A17]/10 text-[#C85A17]"
                      : "border-[#E5DFD3] bg-white text-[#4A5568]"
                  }`}
                >
                  {tp === "All" ? "All Sources" : tp}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPortals.map((portal) => (
            <a
              key={portal.id}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 flex flex-col justify-between hover:border-[#0F1D3A]/40 hover:bg-white hover:shadow-sm transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      portal.type === "Official Government"
                        ? "bg-[#1D4ED8]/10 text-[#1D4ED8]"
                        : "bg-[#0F766E]/10 text-[#0F766E]"
                    }`}
                  >
                    {portal.type}
                  </span>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {portal.pillar}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F1D3A] group-hover:text-[#C85A17] transition">
                    {portal.name}
                  </h3>
                  <ExternalLink className="h-4 w-4 text-[#64748B] shrink-0 mt-1" />
                </div>

                <p className="text-xs font-semibold text-[#0F1D3A]">
                  Best for: {portal.bestFor}
                </p>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {portal.description}
                </p>
              </div>

              <span className="font-code text-[11px] text-[#64748B] mt-3 pt-2 border-t border-[#E5DFD3]">
                {portal.domain}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Beginner Legal Glossary */}
      <section
        id="glossary"
        className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
              <BookMarked className="h-3.5 w-3.5" />
              <span>Decode the Jargon</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              Plain-English Indian Legal Glossary
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Search: Bare Act, Writ, PIL, BNS..."
              className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] pl-9 pr-3 py-2 text-sm text-[#0F1D3A] focus:outline-none focus:border-[#0F1D3A]"
            />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <div
              key={entry.term}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#0F1D3A]">
                  {entry.term}
                </h3>
                <span className="rounded-full bg-white border border-[#E5DFD3] px-2.5 py-0.5 text-[10px] font-medium text-[#64748B]">
                  {entry.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                {entry.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
