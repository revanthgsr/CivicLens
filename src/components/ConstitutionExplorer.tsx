"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search, Scale } from "lucide-react";
import {
  FUNDAMENTAL_DUTIES,
  FUNDAMENTAL_RIGHTS,
  KEY_CONSTITUTION_ARTICLES,
  LANDMARK_CASES,
} from "@/data/constitution";

export function ConstitutionExplorer() {
  const [rightsTab, setRightsTab] = useState<"rights" | "duties">("rights");
  const [articleQuery, setArticleQuery] = useState("");
  const [partFilter, setPartFilter] = useState<string>("all");

  const parts = useMemo(() => {
    const set = new Set(KEY_CONSTITUTION_ARTICLES.map((a) => a.part));
    return ["all", ...Array.from(set)];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    return KEY_CONSTITUTION_ARTICLES.filter((a) => {
      const matchPart = partFilter === "all" || a.part === partFilter;
      const matchQuery =
        !q ||
        a.article.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.plainSummary.toLowerCase().includes(q);
      return matchPart && matchQuery;
    });
  }, [articleQuery, partFilter]);

  return (
    <div className="space-y-12">
      {/* Fundamental Rights vs Duties */}
      <section className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Part III &amp; Part IVA of the Constitution
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              Your Fundamental Rights &amp; Duties
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2EEE6] p-1">
            <button
              type="button"
              onClick={() => setRightsTab("rights")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                rightsTab === "rights"
                  ? "bg-[#0F1D3A] text-white"
                  : "text-[#334155]"
              }`}
            >
              6 Fundamental Rights
            </button>
            <button
              type="button"
              onClick={() => setRightsTab("duties")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                rightsTab === "duties"
                  ? "bg-[#0F1D3A] text-white"
                  : "text-[#334155]"
              }`}
            >
              11 Fundamental Duties
            </button>
          </div>
        </div>

        {rightsTab === "rights" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {FUNDAMENTAL_RIGHTS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#0F1D3A]">
                    {group.title}
                  </h3>
                  <span className="font-code text-xs rounded-full bg-white border border-[#E5DFD3] px-2.5 py-0.5 text-[#C85A17]">
                    {group.articles}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  <strong>What it gives you:</strong> {group.givesYou}
                </p>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  <strong>Reasonable limits:</strong> {group.reasonableLimits}
                </p>
                <div className="rounded-lg bg-white border border-[#E5DFD3] p-3 text-xs text-[#0F766E]">
                  <strong>Real-life example:</strong> {group.realLifeExample}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {FUNDAMENTAL_DUTIES.map((duty, idx) => (
              <div
                key={duty}
                className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 flex items-start gap-3"
              >
                <span className="font-code text-xs font-bold text-[#C85A17] mt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-[#334155] leading-relaxed">{duty}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Landmark Cases */}
      <section className="space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
            <Scale className="h-3.5 w-3.5" />
            <span>Constitutional Stories</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
            6 Landmark Supreme Court Cases That Shaped Everyday Freedom
          </h2>
          <p className="text-sm text-[#4A5568] mt-1">
            Rights on paper grow through real citizens challenging unfair laws
            in court.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LANDMARK_CASES.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-[#E5DFD3] bg-white p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F2EEE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F1D3A]">
                    {c.coreTopic}
                  </span>
                  <span className="font-code text-xs font-semibold text-[#C85A17]">
                    {c.year}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F1D3A]">
                  {c.name}
                </h3>
                <p className="text-xs font-semibold text-[#1D4ED8] italic">
                  &ldquo;{c.hook}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                  {c.story}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-3.5 text-xs text-[#0F1D3A] leading-relaxed">
                <strong className="text-[#0F766E]">What changed:</strong>{" "}
                {c.whatChanged}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Searchable Key Articles */}
      <section
        id="articles"
        className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Quick Constitution Reference</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F1D3A] mt-1">
              Essential Articles Explained Simply
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search Article 21, Speech, Bail..."
              className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] pl-9 pr-3 py-2 text-sm text-[#0F1D3A] focus:outline-none focus:border-[#0F1D3A]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {parts.map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => setPartFilter(pt)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                partFilter === pt
                  ? "bg-[#0F1D3A] text-white"
                  : "bg-[#F2EEE6] text-[#334155] hover:bg-[#E5DFD3]"
              }`}
            >
              {pt === "all" ? "All Parts" : pt}
            </button>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {filteredArticles.map((item) => (
            <div
              key={item.article}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-code text-xs font-bold text-[#C85A17]">
                  {item.article}
                </span>
                <span className="text-[11px] font-medium text-[#64748B]">
                  {item.part}
                </span>
              </div>
              <h3 className="font-semibold text-sm text-[#0F1D3A]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5568] leading-relaxed">
                {item.plainSummary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
