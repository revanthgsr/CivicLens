"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import {
  RESPONSIBILITY_ITEMS,
  type GovernmentLevel,
} from "@/data/pillars";

const LEVEL_STYLES: Record<
  GovernmentLevel,
  { label: string; badgeClass: string }
> = {
  union: {
    label: "Union (Central Govt)",
    badgeClass: "bg-[#1D4ED8]/10 text-[#1D4ED8] border-[#1D4ED8]/25",
  },
  state: {
    label: "State Govt",
    badgeClass: "bg-[#C85A17]/10 text-[#C85A17] border-[#C85A17]/25",
  },
  concurrent: {
    label: "Both (Concurrent)",
    badgeClass: "bg-[#B45309]/10 text-[#B45309] border-[#B45309]/25",
  },
  local: {
    label: "Local Body (City/Village)",
    badgeClass: "bg-[#0F766E]/10 text-[#0F766E] border-[#0F766E]/25",
  },
};

export function WhoIsResponsibleLookup() {
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<GovernmentLevel | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESPONSIBILITY_ITEMS.filter((item) => {
      const matchesLevel = levelFilter === "all" || item.level === levelFilter;
      const matchesQuery =
        !q ||
        item.issue.toLowerCase().includes(q) ||
        item.whoHandlesIt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.plainExplanation.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [query, levelFilter]);

  return (
    <div
      id="who-is-responsible"
      className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5"
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          Federalism Made Practical (Seventh Schedule + 73rd/74th Amendments)
        </p>
        <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
          Who Is Responsible For What?
        </h3>
        <p className="text-sm text-[#4A5568] max-w-3xl">
          India divides power across three tiers: the <strong>Union (Centre)</strong>,
          your <strong>State Government</strong>, and <strong>Local Bodies</strong>{" "}
          (Municipalities / Panchayats). Pick an everyday issue below to see who
          actually holds responsibility.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search issue: pothole, police, passport, tax..."
            className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] pl-10 pr-4 py-2.5 text-sm text-[#0F1D3A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0F1D3A]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "union", "state", "concurrent", "local"] as const).map(
            (lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  levelFilter === lvl
                    ? "bg-[#0F1D3A] text-white"
                    : "bg-[#F2EEE6] text-[#334155] hover:bg-[#E5DFD3]"
                }`}
              >
                {lvl === "all" ? "All Tiers" : LEVEL_STYLES[lvl].label}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const style = LEVEL_STYLES[item.level];
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badgeClass}`}
                  >
                    {style.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {item.category}
                  </span>
                </div>
                <h4 className="font-display text-lg font-semibold text-[#0F1D3A]">
                  {item.issue}
                </h4>
                <p className="text-xs font-semibold text-[#334155]">
                  Handled by: {item.whoHandlesIt}
                </p>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {item.plainExplanation}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5DFD3] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#64748B] truncate">{item.whereToAct}</span>
                <a
                  href={item.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F1D3A] hover:text-[#C85A17] shrink-0"
                >
                  Portal <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
