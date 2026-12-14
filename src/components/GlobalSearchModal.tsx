"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, ExternalLink } from "lucide-react";
import { KEY_CONSTITUTION_ARTICLES } from "@/data/constitution";
import { RESPONSIBILITY_ITEMS } from "@/data/pillars";
import { EVERYDAY_SCENARIOS } from "@/data/everyday-law";
import { LEGAL_GLOSSARY, OFFICIAL_PORTALS } from "@/data/portals";

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  external?: boolean;
}

const ROUTE_PAGES: SearchResult[] = [
  {
    id: "page-home",
    title: "Home — Start Here",
    subtitle: "60-second overview of CivicLens and guided learning paths",
    badge: "Page",
    href: "/",
  },
  {
    id: "page-big-picture",
    title: "The Big Picture (3 Pillars & Who Is Responsible?)",
    subtitle: "Legislature, Executive, Judiciary + Union vs. State vs. Local lookup",
    badge: "Page",
    href: "/how-india-runs",
  },
  {
    id: "page-parliament",
    title: "Inside Parliament (Visual Tour)",
    subtitle: "New Parliament vs. Samvidhan Sadan, Lok Sabha, Rajya Sabha, MP vs. MLA & Bill-to-Act",
    badge: "Page",
    href: "/parliament",
  },
  {
    id: "page-executive",
    title: "The Executive (Ministers & Civil Services)",
    subtitle: "PM, President, IAS/IPS, District Collectors, Delegated Legislation",
    badge: "Page",
    href: "/executive",
  },
  {
    id: "page-judiciary",
    title: "The Judiciary (Courts, Cases & Writs)",
    subtitle: "Supreme Court to District Courts, Criminal vs. Civil stages, No Juries, 5 Writs",
    badge: "Page",
    href: "/judiciary",
  },
  {
    id: "page-constitution",
    title: "Constitution & Rights Explorer",
    subtitle: "Clickable Preamble, Fundamental Rights, Landmark Cases & Key Articles",
    badge: "Page",
    href: "/constitution",
  },
  {
    id: "page-everyday",
    title: "Everyday Rights ('What If...')",
    subtitle: "Police/FIR (BNSS), RTI, Consumer Rights, Rent, Cybercrime 1930 & Free Legal Aid",
    badge: "Page",
    href: "/everyday-law",
  },
  {
    id: "page-portals",
    title: "Official Portals Hub & Legal Glossary",
    subtitle: "Verified .gov.in portals, civic-tech tools & beginner glossary",
    badge: "Page",
    href: "/portals",
  },
];

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const allItems: SearchResult[] = useMemo(() => {
    const articles: SearchResult[] = KEY_CONSTITUTION_ARTICLES.map((a) => ({
      id: `art-${a.article}`,
      title: `${a.article}: ${a.title}`,
      subtitle: a.plainSummary,
      badge: "Constitution",
      href: "/constitution#articles",
    }));

    const responsibilities: SearchResult[] = RESPONSIBILITY_ITEMS.map((r) => ({
      id: `resp-${r.id}`,
      title: r.issue,
      subtitle: `${r.whoHandlesIt} (${r.listName})`,
      badge: "Who Handles?",
      href: "/how-india-runs#who-is-responsible",
    }));

    const scenarios: SearchResult[] = EVERYDAY_SCENARIOS.map((s) => ({
      id: `sc-${s.id}`,
      title: s.title,
      subtitle: s.summary,
      badge: "Everyday Right",
      href: `/everyday-law#${s.id}`,
    }));

    const glossary: SearchResult[] = LEGAL_GLOSSARY.map((g) => ({
      id: `gl-${g.term}`,
      title: g.term,
      subtitle: g.meaning,
      badge: "Glossary",
      href: "/portals#glossary",
    }));

    const portals: SearchResult[] = OFFICIAL_PORTALS.map((p) => ({
      id: `pt-${p.id}`,
      title: `${p.name} (${p.domain})`,
      subtitle: p.bestFor,
      badge: "Portal",
      href: p.url,
      external: true,
    }));

    return [
      ...ROUTE_PAGES,
      ...scenarios,
      ...responsibilities,
      ...articles,
      ...glossary,
      ...portals,
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return ROUTE_PAGES;
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allItems]);

  if (!open) return null;

  const handleSelect = (item: SearchResult) => {
    onClose();
    setQuery("");
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F1D3A]/50 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search CivicLens"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E5DFD3] px-4 py-3.5">
          <Search className="h-5 w-5 text-[#4A5568] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: Lok Sabha, FIR, Article 21, pothole, RTI, Bare Act..."
            className="w-full bg-transparent text-sm sm:text-base text-[#0F1D3A] placeholder-[#94A3B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#FAF8F4] hover:text-[#0F1D3A]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto divide-y divide-[#F2EEE6]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#4A5568]">
              No matches found for &ldquo;{query}&rdquo;. Try terms like{" "}
              <span className="font-medium text-[#0F1D3A]">Parliament</span>,{" "}
              <span className="font-medium text-[#0F1D3A]">FIR</span>,{" "}
              <span className="font-medium text-[#0F1D3A]">Writ</span>, or{" "}
              <span className="font-medium text-[#0F1D3A]">RTI</span>.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full px-4 py-3 text-left hover:bg-[#FAF8F4] transition flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-md bg-[#F2EEE6] px-2 py-0.5 text-[11px] font-medium text-[#0F1D3A]">
                      {item.badge}
                    </span>
                    <span className="font-medium text-sm text-[#0F1D3A] truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5568] mt-1 line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
                {item.external ? (
                  <ExternalLink className="h-4 w-4 text-[#64748B] shrink-0" />
                ) : (
                  <ArrowRight className="h-4 w-4 text-[#64748B] shrink-0" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="border-t border-[#E5DFD3] bg-[#FAF8F4] px-4 py-2 text-[11px] text-[#64748B] flex items-center justify-between">
          <span>Search across pages, rights guides, Constitution articles &amp; glossary</span>
          <span className="font-code hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
