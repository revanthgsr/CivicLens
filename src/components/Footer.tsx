import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E5DFD3] bg-[#F2EEE6]/70 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F1D3A] text-white">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-bold text-[#0F1D3A]">
                CivicLens
              </span>
            </div>
            <p className="text-sm text-[#4A5568] max-w-md leading-relaxed">
              A beginner-first visual guide to India&apos;s Constitution, Parliament,
              Executive, Courts, and everyday citizen rights—designed to build real
              civic sense from zero background.
            </p>
            <p className="text-xs text-[#64748B]">
              Educational awareness only, not formal legal advice. References updated
              for BNS, BNSS &amp; BSA (2024). Institutional photos credited to Wikimedia
              Commons / Govt. of India under open licenses.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F1D3A] mb-3">
              Learn the System
            </h3>
            <ul className="space-y-2 text-sm text-[#4A5568]">
              <li>
                <Link href="/how-india-runs" className="hover:text-[#0F1D3A]">
                  The Big Picture (3 Pillars)
                </Link>
              </li>
              <li>
                <Link href="/parliament" className="hover:text-[#0F1D3A]">
                  Inside Parliament Tour
                </Link>
              </li>
              <li>
                <Link href="/executive" className="hover:text-[#0F1D3A]">
                  The Executive
                </Link>
              </li>
              <li>
                <Link href="/judiciary" className="hover:text-[#0F1D3A]">
                  The Judiciary &amp; Writs
                </Link>
              </li>
              <li>
                <Link href="/constitution" className="hover:text-[#0F1D3A]">
                  Constitution &amp; Landmark Cases
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F1D3A] mb-3">
              Citizen Action
            </h3>
            <ul className="space-y-2 text-sm text-[#4A5568]">
              <li>
                <Link href="/everyday-law" className="hover:text-[#0F1D3A]">
                  Everyday Rights (&ldquo;What If...&rdquo;)
                </Link>
              </li>
              <li>
                <Link href="/portals" className="hover:text-[#0F1D3A]">
                  Official Portals &amp; Glossary
                </Link>
              </li>
              <li>
                <a
                  href="https://sansad.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0F1D3A]"
                >
                  Digital Sansad <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.indiacode.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0F1D3A]"
                >
                  India Code (Bare Acts) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://nalsa.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0F1D3A]"
                >
                  NALSA Legal Aid (15100) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
