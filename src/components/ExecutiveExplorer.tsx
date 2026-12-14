"use client";

import { useState } from "react";
import { Briefcase, Landmark } from "lucide-react";
import {
  DELEGATED_LEGISLATION_FLOW,
  EXECUTIVE_WINGS,
} from "@/data/executive-judiciary";

export function ExecutiveExplorer() {
  const [selectedWing, setSelectedWing] = useState<"political" | "permanent">(
    "political"
  );
  const wing =
    EXECUTIVE_WINGS.find((w) => w.id === selectedWing) ?? EXECUTIVE_WINGS[0];

  return (
    <div className="space-y-8">
      {/* Political vs Permanent Executive */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Two Halves of the Executive
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              Elected Ministers vs. Career Civil Servants
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-[#F2EEE6] p-1">
            {EXECUTIVE_WINGS.map((w) => {
              const active = w.id === selectedWing;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWing(w.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-[#1D4ED8] text-white shadow-xs"
                      : "text-[#334155] hover:text-[#0F1D3A]"
                  }`}
                >
                  {w.id === "political" ? "Political Executive" : "Permanent Executive"}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-[#1D4ED8]">
              {wing.id === "political" ? (
                <Landmark className="h-5 w-5" />
              ) : (
                <Briefcase className="h-5 w-5" />
              )}
              <span className="text-sm font-semibold">{wing.subtitle}</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
              {wing.title}
            </h3>

            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Who Is In It
              </p>
              <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-4">
                {wing.whoTheyAre.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-[#4A5568] leading-relaxed">
              <strong className="text-[#0F1D3A]">Core Job:</strong> {wing.coreJob}
            </p>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                How They Are Chosen
              </p>
              <p className="text-sm text-[#0F1D3A] mt-1 leading-relaxed">
                {wing.howSelected}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Tenure
              </p>
              <p className="text-sm text-[#0F1D3A] mt-1">{wing.term}</p>
            </div>
            <div className="rounded-xl border border-[#1D4ED8]/20 bg-[#EFF6FF] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                How You Meet Them in Daily Life
              </p>
              <p className="text-xs sm:text-sm text-[#1E3A8A] mt-1 leading-relaxed">
                {wing.everydayImpact}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Delegated Legislation */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            Hidden Power You Should Know
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0F1D3A] mt-1">
            Delegated Legislation: How Ministries Turn Acts into Detailed Rules
          </h2>
          <p className="text-sm text-[#4A5568] mt-1 max-w-3xl">
            Parliament cannot vote on every fine amount, application form, or
            technical threshold. So Acts delegate power to Ministries to write{" "}
            <strong>Rules, Regulations, and Notifications</strong>—published in
            the official e-Gazette.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {DELEGATED_LEGISLATION_FLOW.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-2"
            >
              <span className="font-code text-xs font-semibold text-[#1D4ED8]">
                STEP 0{item.step}
              </span>
              <h3 className="font-semibold text-base text-[#0F1D3A]">
                {item.label}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                {item.example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
