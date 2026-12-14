import { ShieldAlert } from "lucide-react";

interface DisclaimerBannerProps {
  compact?: boolean;
}

export function DisclaimerBanner({ compact = false }: DisclaimerBannerProps) {
  return (
    <div
      className={`rounded-xl border border-[#E6D5B8] bg-[#FFFBEB] text-[#78350F] ${
        compact ? "px-4 py-2.5 text-xs" : "px-4 py-3.5 text-sm"
      } flex items-start gap-3`}
    >
      <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" />
      <p className="leading-relaxed">
        <strong>Educational Awareness Only:</strong> CivicLens explains how Indian law and
        institutions work in plain English—it is not formal legal advice. Criminal law
        references reflect the <strong>BNS, BNSS &amp; BSA (effective July 2024)</strong>.
        For a specific personal dispute, consult a qualified advocate or call{" "}
        <strong className="font-code">15100</strong> (NALSA Free Legal Aid).
      </p>
    </div>
  );
}
