"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PREAMBLE_TERMS } from "@/data/constitution";

export function InteractivePreamble() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = PREAMBLE_TERMS[selectedIndex];

  return (
    <section className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive Preamble • Click Any Highlighted Term</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A]">
          India&apos;s Mission Statement in One Page
        </h2>
        <p className="text-sm text-[#4A5568]">
          The Preamble summarizes what the entire Constitution is trying to
          achieve. Tap any key phrase below to see what it means for you.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[#E6D5B8] bg-[#FFFDF7] p-5 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {PREAMBLE_TERMS.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition border ${
                    active
                      ? "bg-[#0F1D3A] text-white border-[#0F1D3A] shadow-xs"
                      : "bg-white text-[#0F1D3A] border-[#E5DFD3] hover:border-[#B45309]"
                  }`}
                >
                  {item.word}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#64748B] mt-4 pt-3 border-t border-[#F0E6D2]">
            Adopted by the Constituent Assembly on <strong>26 November 1949</strong>{" "}
            and came into force on <strong>26 January 1950</strong> (Republic Day).
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3">
          <span className="font-code text-xs font-semibold text-[#B45309]">
            SELECTED PHRASE
          </span>
          <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
            {current.word}
          </h3>
          <p className="text-sm text-[#334155] leading-relaxed">
            <strong>Meaning:</strong> {current.meaning}
          </p>
          <p className="text-xs sm:text-sm text-[#0F766E] bg-white border border-[#E5DFD3] rounded-xl p-3 leading-relaxed">
            <strong>Why it matters:</strong> {current.whyItMatters}
          </p>
        </div>
      </div>
    </section>
  );
}
