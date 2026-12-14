import { ExternalLink, BookOpenCheck } from "lucide-react";

export interface SourceLink {
  label: string;
  domain: string;
  url: string;
  note: string;
}

interface SourceBridgeCardProps {
  title?: string;
  subtitle?: string;
  links: SourceLink[];
}

export function SourceBridgeCard({
  title = "Verify & Go Deeper on Official Portals",
  subtitle = "CivicLens teaches the mental model first—click below to explore live records, statutes, or take direct citizen action.",
  links,
}: SourceBridgeCardProps) {
  return (
    <section className="rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6]/70 p-6 sm:p-7">
      <div className="flex items-start gap-3 mb-4">
        <div className="rounded-lg bg-[#0F1D3A] p-2 text-white shrink-0">
          <BookOpenCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0F1D3A]">
            {title}
          </h2>
          <p className="text-sm text-[#4A5568] mt-0.5">{subtitle}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <a
            key={item.url + item.label}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-[#E5DFD3] bg-white p-4 transition hover:border-[#0F1D3A]/40 hover:shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm text-[#0F1D3A] group-hover:text-[#C85A17] transition-colors">
                  {item.label}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#64748B] shrink-0 group-hover:text-[#C85A17]" />
              </div>
              <p className="text-xs text-[#4A5568] mt-1.5 leading-relaxed">
                {item.note}
              </p>
            </div>
            <span className="font-code text-[11px] text-[#64748B] mt-3 inline-block">
              {item.domain}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
