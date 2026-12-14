import Image from "next/image";
import { MapPin, ExternalLink } from "lucide-react";
import type { InstitutionPhoto } from "@/data/media";

interface InstitutionPhotoCardProps {
  photo: InstitutionPhoto;
  badge?: string;
  aspectClass?: string;
}

export function InstitutionPhotoCard({
  photo,
  badge,
  aspectClass = "aspect-[16/10]",
}: InstitutionPhotoCardProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white shadow-sm">
      <div className={`relative w-full overflow-hidden bg-[#ECE6DA] ${aspectClass}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        />
        {badge ? (
          <span className="absolute top-3 left-3 rounded-full bg-[#0F1D3A]/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {badge}
          </span>
        ) : null}
      </div>
      <figcaption className="p-4 sm:p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#0F1D3A]">
            {photo.title}
          </h3>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5568]">
            <MapPin className="h-3.5 w-3.5 text-[#C85A17]" />
            {photo.location}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#4A5568]">{photo.caption}</p>
        <div className="pt-2 border-t border-[#F0ECE3] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <span>
            Credit: <strong className="font-medium text-[#334155]">{photo.credit}</strong> •{" "}
            <span className="font-code">{photo.license}</span>
          </span>
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#0F1D3A] underline underline-offset-2"
          >
            Source
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
