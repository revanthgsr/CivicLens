"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, Search, X } from "lucide-react";
import { GlobalSearchModal } from "./GlobalSearchModal";

const NAV_LINKS = [
  { href: "/how-india-runs", label: "Big Picture" },
  { href: "/parliament", label: "Parliament" },
  { href: "/executive", label: "Executive" },
  { href: "/judiciary", label: "Judiciary" },
  { href: "/constitution", label: "Constitution" },
  { href: "/everyday-law", label: "Everyday Rights" },
  { href: "/portals", label: "Portals" },
];

export function Navbar() {
  const pathname = usePathname();
  const normalizedPathname =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5DFD3] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F1D3A] text-white shadow-xs group-hover:bg-[#C85A17] transition-colors">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-[#0F1D3A]">
                CivicLens
              </span>
              <span className="hidden sm:block text-[10px] font-medium uppercase tracking-wider text-[#64748B] -mt-1">
                India Civic &amp; Law Guide
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = normalizedPathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-[#0F1D3A] text-white"
                      : "text-[#334155] hover:bg-[#F2EEE6] hover:text-[#0F1D3A]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD3] bg-white px-3 py-1.5 text-sm text-[#4A5568] shadow-2xs hover:border-[#0F1D3A]/40 hover:text-[#0F1D3A] transition"
            >
              <Search className="h-4 w-4 text-[#C85A17]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-block rounded bg-[#F2EEE6] px-1.5 py-0.5 font-code text-[10px] text-[#4A5568]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden rounded-xl border border-[#E5DFD3] bg-white p-2 text-[#0F1D3A]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5DFD3] bg-white px-4 py-3 space-y-1">
            <Link
              href="/"
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                normalizedPathname === "/"
                  ? "bg-[#0F1D3A] text-white"
                  : "text-[#334155] hover:bg-[#FAF8F4]"
              }`}
            >
              Home (Start Here)
            </Link>
            {NAV_LINKS.map((link) => {
              const active = normalizedPathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-[#0F1D3A] text-white"
                      : "text-[#334155] hover:bg-[#FAF8F4]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
