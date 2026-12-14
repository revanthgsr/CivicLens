"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  ListChecks,
} from "lucide-react";
import { EVERYDAY_SCENARIOS } from "@/data/everyday-law";

export function EverydayRightsExplorer() {
  const [selectedId, setSelectedId] = useState(EVERYDAY_SCENARIOS[0].id);
  const scenario =
    EVERYDAY_SCENARIOS.find((s) => s.id === selectedId) ??
    EVERYDAY_SCENARIOS[0];

  return (
    <div className="space-y-8">
      {/* Scenario Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {EVERYDAY_SCENARIOS.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? "border-[#0F1D3A] bg-[#0F1D3A] text-white shadow-xs"
                  : "border-[#E5DFD3] bg-white text-[#334155] hover:border-[#0F1D3A]/40"
              }`}
            >
              {item.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Selected Scenario Detail */}
      <section
        id={scenario.id}
        className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-2 border-b border-[#F2EEE6] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#F2EEE6] px-3 py-1 text-xs font-semibold text-[#C85A17]">
              {scenario.category}
            </span>
            <span className="font-code text-xs text-[#64748B]">
              {scenario.legalBasis}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A]">
            {scenario.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
            {scenario.summary}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Rights */}
          <div className="lg:col-span-6 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Your Rights on Paper</span>
            </div>
            <ul className="space-y-2.5">
              {scenario.rights.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0 mt-2" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step by Step */}
          <div className="lg:col-span-6 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
              <ListChecks className="h-4 w-4" />
              <span>Step-by-Step What To Do</span>
            </div>
            <ol className="space-y-2.5">
              {scenario.steps.map((st, idx) => (
                <li
                  key={st}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                >
                  <span className="font-code text-xs font-bold text-[#1D4ED8] shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Common Myths */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            <AlertTriangle className="h-4 w-4" />
            <span>Common Myths vs. Legal Reality</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {scenario.myths.map((m) => (
              <div
                key={m.myth}
                className="rounded-xl border border-[#E6D5B8] bg-[#FFFBEB] p-4 space-y-1.5"
              >
                <p className="text-xs font-semibold text-[#92400E]">
                  Myth: {m.myth}
                </p>
                <p className="text-xs sm:text-sm text-[#0F1D3A] leading-relaxed">
                  <strong>Reality:</strong> {m.reality}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Action Links */}
        <div className="pt-4 border-t border-[#F2EEE6] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Take Action / Verify
          </span>
          <div className="flex flex-wrap gap-2">
            {scenario.actionLinks.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1D3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C85A17] transition"
              >
                {lnk.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
