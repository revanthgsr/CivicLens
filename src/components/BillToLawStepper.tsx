"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { BILL_TO_LAW_STEPS } from "@/data/parliament";

export function BillToLawStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BILL_TO_LAW_STEPS[activeIndex];

  return (
    <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
            Interactive Pipeline • 8 Steps
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
            How a Political Idea Becomes an Enforceable Law
          </h2>
          <p className="text-sm text-[#4A5568] mt-1">
            Click any stage below to trace how a <strong>Bill</strong> (draft)
            becomes an <strong>Act</strong> (binding law) and gets enforced.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="rounded-lg border border-[#E5DFD3] px-3 py-1.5 text-xs font-semibold text-[#0F1D3A] disabled:opacity-40 hover:bg-[#FAF8F4] inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <button
            type="button"
            disabled={activeIndex === BILL_TO_LAW_STEPS.length - 1}
            onClick={() =>
              setActiveIndex((i) =>
                Math.min(BILL_TO_LAW_STEPS.length - 1, i + 1)
              )
            }
            className="rounded-lg bg-[#0F1D3A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#1E335C] inline-flex items-center gap-1"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stepper buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {BILL_TO_LAW_STEPS.map((st, idx) => {
          const active = idx === activeIndex;
          const completed = idx < activeIndex;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl border p-2.5 text-left transition ${
                active
                  ? "border-[#C85A17] bg-[#C85A17] text-white shadow-xs"
                  : completed
                  ? "border-[#0F766E]/40 bg-[#0F766E]/10 text-[#0F1D3A]"
                  : "border-[#E5DFD3] bg-[#FAF8F4] text-[#334155] hover:border-[#0F1D3A]/40"
              }`}
            >
              <span
                className={`font-code text-[11px] block ${
                  active ? "text-white/80" : "text-[#64748B]"
                }`}
              >
                0{st.step}
              </span>
              <span className="text-xs font-semibold line-clamp-2 mt-0.5">
                {st.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Step Detail */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 sm:p-6 grid gap-5 md:grid-cols-12">
        <div className="md:col-span-8 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5DFD3] px-3 py-0.5 text-xs font-semibold text-[#C85A17]">
            <FileText className="h-3.5 w-3.5" />
            {current.phase}
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F1D3A]">
            {current.title}
          </h3>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {current.plainSummary}
          </p>
        </div>

        <div className="md:col-span-4 space-y-3 border-t md:border-t-0 md:border-l border-[#E5DFD3] pt-4 md:pt-0 md:pl-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Who Acts Here
            </p>
            <p className="text-sm font-medium text-[#0F1D3A] mt-1">
              {current.whoActs}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Why It Matters for Citizens
            </p>
            <p className="text-xs sm:text-sm text-[#4A5568] mt-1 leading-relaxed">
              {current.whyItMatters}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
