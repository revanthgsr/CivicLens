"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RefreshCw } from "lucide-react";
import {
  CHECKS_AND_BALANCES_LOOPS,
  THREE_PILLARS,
  type PillarId,
} from "@/data/pillars";

const ACCENT_MAP: Record<PillarId, string> = {
  legislature: "#C85A17",
  executive: "#1D4ED8",
  judiciary: "#0F766E",
};

export function ThreePillarsInteractive() {
  const [selectedPillar, setSelectedPillar] = useState<PillarId>("legislature");
  const [selectedLoopId, setSelectedLoopId] = useState<string>(
    CHECKS_AND_BALANCES_LOOPS[0].id
  );

  const activePillar =
    THREE_PILLARS.find((p) => p.id === selectedPillar) ?? THREE_PILLARS[0];
  const activeLoop =
    CHECKS_AND_BALANCES_LOOPS.find((l) => l.id === selectedLoopId) ??
    CHECKS_AND_BALANCES_LOOPS[0];

  return (
    <div className="space-y-10">
      {/* Interactive Pillar Tabs */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 shadow-2xs space-y-6">
        <div className="flex flex-wrap gap-2">
          {THREE_PILLARS.map((pillar) => {
            const active = pillar.id === selectedPillar;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition flex items-center gap-2 ${
                  active
                    ? "text-white shadow-sm"
                    : "bg-[#FAF8F4] text-[#334155] hover:bg-[#F2EEE6]"
                }`}
                style={active ? { backgroundColor: pillar.accentHex } : undefined}
              >
                <span>{pillar.name}</span>
                <span
                  className={`text-xs ${
                    active ? "text-white/85" : "text-[#64748B]"
                  }`}
                >
                  ({pillar.badgeLabel})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <span
                className="inline-block rounded-full px-3 py-0.5 text-xs font-semibold text-white mb-2"
                style={{ backgroundColor: activePillar.accentHex }}
              >
                {activePillar.tagline}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
                {activePillar.name}
              </h3>
              <p className="text-sm sm:text-base text-[#4A5568] mt-2 leading-relaxed">
                {activePillar.primaryRole}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Union (National) Level
                </p>
                <p className="text-sm font-medium text-[#0F1D3A] mt-1">
                  {activePillar.unionMembers}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  State Level
                </p>
                <p className="text-sm font-medium text-[#0F1D3A] mt-1">
                  {activePillar.stateMembers}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5DFD3] bg-[#F2EEE6]/50 p-4 text-sm text-[#334155]">
              <strong className="text-[#0F1D3A]">Everyday Impact:</strong>{" "}
              {activePillar.everydayExample}
            </div>

            <div>
              <Link
                href={activePillar.route}
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ color: activePillar.accentHex }}
              >
                Explore full {activePillar.name} visual guide
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F1D3A]">
              How It Checks the Other Two Organs
            </p>
            {activePillar.checksOnOthers.map((chk) => (
              <div
                key={chk.target}
                className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1D3A]">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: activePillar.accentHex }}
                  />
                  <span>{chk.target}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                  {chk.how}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checks & Balances Real-Time Loops */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Interdependence in Action</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#0F1D3A] mt-1">
              {activeLoop.title}
            </h3>
            <p className="text-sm text-[#4A5568]">{activeLoop.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CHECKS_AND_BALANCES_LOOPS.map((loop) => (
              <button
                key={loop.id}
                type="button"
                onClick={() => setSelectedLoopId(loop.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  loop.id === selectedLoopId
                    ? "bg-[#0F1D3A] text-white"
                    : "bg-[#F2EEE6] text-[#334155] hover:bg-[#E5DFD3]"
                }`}
              >
                {loop.id === "lawmaking" ? "Lawmaking Loop" : "Checks & Pushback Loop"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {activeLoop.steps.map((st) => (
            <div
              key={st.step}
              className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: ACCENT_MAP[st.organ] }}
                  >
                    {st.organLabel}
                  </span>
                  <span className="font-code text-xs text-[#64748B]">
                    0{st.step}
                  </span>
                </div>
                <h4 className="font-semibold text-sm text-[#0F1D3A]">
                  {st.title}
                </h4>
                <p className="text-xs text-[#4A5568] mt-1.5 leading-relaxed">
                  {st.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
