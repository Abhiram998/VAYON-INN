import Image from "next/image";
import Link from "next/link";
import type { DiscoverItem } from "@/types/discover";

const CATEGORY_LABELS: Record<DiscoverItem["category"], string> = {
  place: "Sightseeing & Heritage",
  experience: "Shopping & Culture",
  transit: "Transit Hub",
  essential: "Essential Service",
  kerala: "Wider Kerala Getaway",
};

interface DiscoverEditorialProps {
  items: DiscoverItem[];
}

export default function DiscoverEditorial({ items }: DiscoverEditorialProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
      {items.map((item) => {
        const isUtility = item.category === "essential" || item.category === "transit";
        const distanceLabel = item.distance ?? `${item.straightLineDistanceKm} km straight-line`;
        const driveLabel =
          item.estimatedDriveMinutes !== null
            ? `~${item.estimatedDriveMinutes} min drive`
            : item.travelTime;

        return (
          <article
            key={item.id}
            className="group flex flex-col h-full bg-surface-container-lowest rounded-sm overflow-hidden shadow-[0_6px_22px_rgba(44,34,20,0.04)] hover:shadow-[0_12px_30px_rgba(44,34,20,0.08)] transition-shadow duration-300"
          >
            {/* Visual Header */}
            <Link
              href={`/discover/${item.slug}`}
              className="block relative w-full aspect-[4/3] overflow-hidden bg-surface-container"
            >
              {item.image ? (
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low to-header-champagne/65 px-6 text-center">
                  <span
                    className="material-symbols-outlined text-4xl text-brand-gold mb-2.5"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="font-body-md text-[11px] text-on-surface-variant/80 mt-1">
                    {item.area}
                  </span>
                </div>
              )}
            </Link>

            {/* Card Body */}
            <div className="flex flex-col flex-grow p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2.5">
                <span className="font-label-caps text-[10px] uppercase tracking-[0.16em] text-brand-gold-text">
                  {item.isWiderKerala ? "Wider Kerala" : item.area}
                </span>
                {item.isWiderKerala && (
                  <>
                    <span className="text-charcoal/25 text-xs" aria-hidden="true">·</span>
                    <span className="font-body-md text-[11px] text-on-surface-variant">
                      {item.area}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-headline-md text-xl md:text-[22px] text-charcoal mb-2.5 leading-snug">
                <Link
                  href={`/discover/${item.slug}`}
                  className="hover:text-brand-gold-text transition-colors"
                >
                  {item.name}
                </Link>
              </h3>

              <p className="font-body-md text-sm text-on-surface-variant font-light leading-relaxed line-clamp-3 mb-4">
                {item.description}
              </p>

              {/* Distance & Drive Time */}
              <div className="mt-auto space-y-4">
                <div className="flex items-start gap-2 text-xs text-on-surface-variant font-body-md pt-3 border-t border-charcoal/6">
                  <span
                    className="material-symbols-outlined text-[16px] text-brand-gold shrink-0 mt-0.5"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    directions_car
                  </span>
                  <span>
                    <span className="text-charcoal font-medium">{distanceLabel}</span>
                    {driveLabel ? ` · ${driveLabel}` : ""}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={`/discover/${item.slug}`}
                    className={`inline-flex items-center justify-center px-5 py-2.5 text-[11px] ${
                      isUtility ? "btn-secondary" : "btn-primary"
                    }`}
                  >
                    View Details
                  </Link>
                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-charcoal font-label-caps text-[10px] uppercase tracking-[0.16em] hover:text-brand-gold-text transition-colors group/dir whitespace-nowrap"
                  >
                    Directions
                    <span
                      className="material-symbols-outlined ml-1 text-[14px] group-hover/dir:translate-x-0.5 transition-transform"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </a>
                </div>

                {item.image && (
                  <p className="font-body-md text-[10px] text-on-surface-variant/80 leading-snug">
                    Photo:{" "}
                    <a
                      href={item.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand-gold-text transition-colors"
                    >
                      {item.image.author}
                    </a>{" "}
                    ·{" "}
                    {item.image.licenseUrl ? (
                      <a
                        href={item.image.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-brand-gold-text transition-colors"
                      >
                        {item.image.license}
                      </a>
                    ) : (
                      item.image.license
                    )}
                    {item.image.license !== "Public domain" ? " (resized)" : ""}
                  </p>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
