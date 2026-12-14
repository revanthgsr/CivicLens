"use client";

import { useState } from "react";
import { CheckCircle2, Users } from "lucide-react";
import { INSTITUTION_PHOTOS } from "@/data/media";
import { PARLIAMENT_CHAMBERS } from "@/data/parliament";
import { InstitutionPhotoCard } from "./InstitutionPhotoCard";

export function ChamberSwitcher() {
  const [selectedId, setSelectedId] = useState<"lok-sabha" | "rajya-sabha">(
    "lok-sabha"
  );

  const chamber =
    PARLIAMENT_CHAMBERS.find((c) => c.id === selectedId) ??
    PARLIAMENT_CHAMBERS[0];
  const photo = INSTITUTION_PHOTOS[chamber.photoKey];

  return (
    <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
            Inside the New Parliament Building
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
            Look Inside Both Chambers: Lok Sabha vs. Rajya Sabha
          </h2>
          <p className="text-sm text-[#4A5568] mt-1">
            Yes—both Houses sit inside the <strong>same New Parliament Building</strong>{" "}
            in New Delhi, just in two different halls with distinct themes.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-[#F2EEE6] p-1">
          {PARLIAMENT_CHAMBERS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#0F1D3A] text-white shadow-xs"
                    : "text-[#334155] hover:text-[#0F1D3A]"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <InstitutionPhotoCard
            photo={photo}
            badge={chamber.theme}
            aspectClass="aspect-[16/10]"
          />
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#0F1D3A]">
              {chamber.name}{" "}
              <span className="text-base font-normal text-[#4A5568]">
                — {chamber.englishName}
              </span>
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <Users className="h-3.5 w-3.5 text-[#C85A17]" />
                <span>Seating &amp; Strength</span>
              </div>
              <p className="text-sm font-medium text-[#0F1D3A] mt-1">
                {chamber.seats}
              </p>
              <p className="text-xs text-[#4A5568] mt-1">
                {chamber.currentStrength}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                How Members Are Chosen
              </p>
              <p className="text-xs sm:text-sm text-[#0F1D3A] mt-1 leading-relaxed">
                {chamber.electedHow}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Term &amp; Dissolution
              </p>
              <p className="text-xs sm:text-sm text-[#0F1D3A] mt-1">
                {chamber.termLength}
              </p>
              <p className="text-xs text-[#4A5568] mt-1">{chamber.canDissolve}</p>
            </div>

            <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Who Runs the Room
              </p>
              <p className="text-xs sm:text-sm text-[#0F1D3A] mt-1 leading-relaxed">
                {chamber.presidingOfficer}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F1D3A]">
              Special Powers Unique to {chamber.name}
            </p>
            <ul className="space-y-2">
              {chamber.specialPowers.map((power) => (
                <li
                  key={power}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>{power}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
