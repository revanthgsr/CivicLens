import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Landmark,
  Scale,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { INSTITUTION_PHOTOS } from "@/data/media";
import { THREE_PILLARS } from "@/data/pillars";
import { InstitutionPhotoCard } from "@/components/InstitutionPhotoCard";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

const LEARNING_PATHS = [
  {
    step: "01",
    title: "Start From Zero: How India Runs",
    description:
      "See how the Legislature, Executive, and Judiciary balance each other—and look up whether a pothole, FIR, or passport is handled by Delhi, your State, or your Municipality.",
    href: "/how-india-runs",
    icon: Compass,
    tag: "5 min read + lookup tool",
  },
  {
    step: "02",
    title: "Tour Inside Parliament (With Real Photos)",
    description:
      "Still wondering whether Lok Sabha & Rajya Sabha sit in the new building, what happened to the old one, and where MLAs sit? Walk inside with real photos and a Bill-to-Act stepper.",
    href: "/parliament",
    icon: Landmark,
    tag: "Flagship Visual Tour",
  },
  {
    step: "03",
    title: "Explore the Constitution & Landmark Cases",
    description:
      "Click any word of the Preamble to decode it, browse your 6 Fundamental Rights, and read 6 Supreme Court stories that shaped everyday freedom in India.",
    href: "/constitution",
    icon: BookOpen,
    tag: "Interactive Explorer",
  },
  {
    step: "04",
    title: "Everyday Rights ('What If...')",
    description:
      "Stopped by police? Need to file an RTI or report an online UPI scam? Practical plain-English checklists updated for BNS & BNSS (2024) with direct official links.",
    href: "/everyday-law",
    icon: ShieldCheck,
    tag: "6 Practical Checklists",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      {/* Hero */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F1D3A] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C85A17]" />
            <span>Beginner-first guide to Indian law &amp; governance</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F1D3A] leading-[1.12]">
            Understand how India works—from{" "}
            <span className="text-[#C85A17]">Parliament</span> to your{" "}
            <span className="text-[#0F766E]">daily rights</span>.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#4A5568]">
            Most of us only hear fragments of civics in school or see US courtroom
            dramas on TV. <strong>CivicLens</strong> explains India&apos;s actual
            system from scratch—with real photos of the buildings where laws are
            made, clear visual flowcharts, and direct links to official{" "}
            <span className="font-code text-sm bg-[#F2EEE6] px-1.5 py-0.5 rounded">
              .gov.in
            </span>{" "}
            portals.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/how-india-runs"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F1D3A] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1E335C] transition"
            >
              Start the 3-Pillar Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/parliament"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4CCC0] bg-white px-5 py-3 text-sm font-semibold text-[#0F1D3A] hover:border-[#C85A17] hover:text-[#C85A17] transition"
            >
              Tour Inside Parliament
              <Landmark className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E5DFD3]">
            <div>
              <p className="font-display text-2xl font-bold text-[#0F1D3A]">3</p>
              <p className="text-xs text-[#4A5568]">Interdependent Organs</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#0F1D3A]">6</p>
              <p className="text-xs text-[#4A5568]">Everyday Rights Guides</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#0F1D3A]">20+</p>
              <p className="text-xs text-[#4A5568]">Verified Official Portals</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <InstitutionPhotoCard
            photo={INSTITUTION_PHOTOS.newAndOldParliament}
            badge="Real Institutions • New Delhi"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </section>

      <DisclaimerBanner compact />

      {/* 3 Pillars Preview */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
              The Constitutional Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
              Three Pillars That Check &amp; Balance Each Other
            </h2>
          </div>
          <Link
            href="/how-india-runs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1D3A] hover:text-[#C85A17]"
          >
            See how they interact <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {THREE_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.route}
              className="group rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: pillar.accentHex }}
                  >
                    {pillar.badgeLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#94A3B8] group-hover:translate-x-0.5 group-hover:text-[#0F1D3A] transition" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F1D3A]">
                  {pillar.name}
                </h3>
                <p className="text-sm font-medium text-[#4A5568] mt-0.5">
                  {pillar.tagline}
                </p>
                <p className="text-sm text-[#4A5568] mt-3 leading-relaxed">
                  {pillar.primaryRole}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F2EEE6] text-xs text-[#64748B]">
                <strong className="text-[#0F1D3A]">Example:</strong>{" "}
                {pillar.everydayExample}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Guided Learning Paths */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Suggested Journey
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D3A] mt-1">
            Start Where You Are
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LEARNING_PATHS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[#E5DFD3] bg-white p-6 hover:border-[#0F1D3A]/40 hover:shadow-sm transition flex gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F2EEE6] text-[#0F1D3A] group-hover:bg-[#0F1D3A] group-hover:text-white transition">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-code text-xs font-semibold text-[#C85A17]">
                      STEP {item.step}
                    </span>
                    <span className="rounded-full bg-[#FAF8F4] border border-[#E5DFD3] px-2.5 py-0.5 text-[11px] font-medium text-[#4A5568]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1D3A] group-hover:text-[#C85A17] transition">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Portals & Glossary Teaser */}
      <section className="rounded-2xl border border-[#E5DFD3] bg-[#0F1D3A] p-7 sm:p-10 text-white grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
            <Scale className="h-4 w-4" />
            <span>One Hub, Zero Gatekeeping</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Don&apos;t get lost in 20+ fragmented government websites.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            From reading Bare Acts on <strong>India Code</strong> and watching live
            debates on <strong>Digital Sansad</strong> to filing an online{" "}
            <strong>RTI</strong> or checking candidate records on{" "}
            <strong>MyNeta</strong>—we organize every trusted Indian portal alongside a
            plain-English legal glossary.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          <Link
            href="/portals"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0F1D3A] hover:bg-[#FAF8F4] transition"
          >
            <Building2 className="h-4 w-4 text-[#C85A17]" />
            Open Portals &amp; Glossary
          </Link>
          <a
            href="https://sansad.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
          >
            Digital Sansad <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
