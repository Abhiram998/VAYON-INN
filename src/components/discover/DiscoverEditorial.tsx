import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { DiscoverItem } from "@/types/discover";

const CATEGORY_LABELS: Record<DiscoverItem["category"], string> = {
  place: "Sightseeing & Heritage",
  experience: "Shopping & Culture",
  transit: "Transit Hub",
  essential: "Essential Service",
};

function getBadgeClasses(category: DiscoverItem["category"]): string {
  if (category === "essential" || category === "transit") {
    return "inline-block px-2.5 py-1 bg-surface-container-high border border-header-border text-on-surface-variant font-label-caps text-[10px] uppercase tracking-[0.16em] rounded-sm";
  }
  return "inline-block font-label-caps text-[11px] text-brand-gold-text uppercase tracking-[0.18em]";
}

interface DiscoverEditorialProps {
  items: DiscoverItem[];
}

export default function DiscoverEditorial({ items }: DiscoverEditorialProps) {
  return (
    <div className="space-y-0">
      {items.map((item, index) => {
        const isEven = index % 2 === 0;
        const isUtility = item.category === "essential" || item.category === "transit";

        return (
          <ScrollReveal
            key={item.id}
            className="flex items-center py-10 md:py-14 border-b border-header-border/60 last:border-b-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center w-full">
              {/* Visual Column */}
              <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                <Link
                  href={`/discover/${item.slug}`}
                  className="block relative w-full aspect-[4/3] overflow-hidden bg-surface-container border border-header-border/70 rounded-sm group"
                >
                  {item.image ? (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low to-header-champagne/60 px-6 text-center">
                      <span
                        className="material-symbols-outlined text-5xl text-brand-gold mb-3"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                  )}
                </Link>
                {item.image && (
                  <p className="mt-2 font-body-md text-[11px] text-on-surface-variant">
                    Photo:{" "}
                    <a
                      href={item.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand-gold-text transition-colors"
                    >
                      {item.image.author}
                    </a>{" "}
                    · {item.image.license}
                  </p>
                )}
              </div>

              {/* Text Column */}
              <div
                className={`flex flex-col justify-center ${
                  isEven ? "lg:order-1 lg:pr-4 xl:pr-8" : "lg:order-2 lg:pl-4 xl:pl-8"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className={getBadgeClasses(item.category)}>
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
                    {item.area}
                  </span>
                </div>

                <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-4xl text-charcoal mb-4 leading-tight">
                  <Link
                    href={`/discover/${item.slug}`}
                    className="hover:text-brand-gold-text transition-colors"
                  >
                    {item.name}
                  </Link>
                </h2>

                <p className="font-body-lg text-base text-on-surface-variant font-light leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="space-y-2.5 mb-7 text-sm">
                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-lg text-brand-gold shrink-0 mt-0.5"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      directions_car
                    </span>
                    <span className="font-body-md text-on-surface-variant">
                      {item.roadDistanceKm !== null
                        ? `~${item.roadDistanceKm} km by road`
                        : `${item.straightLineDistanceKm} km straight-line`}
                      {item.estimatedDriveMinutes !== null
                        ? ` · ~${item.estimatedDriveMinutes} min drive (excl. traffic)`
                        : ""}
                      <span className="block text-xs text-on-surface-variant/80">
                        Straight-line distance from Vennala: {item.straightLineDistanceKm} km
                      </span>
                    </span>
                  </div>

                  {item.hours && (
                    <div className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-lg text-brand-gold shrink-0 mt-0.5"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        schedule
                      </span>
                      <span className="font-body-md text-on-surface-variant">
                        {item.hours}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-lg text-brand-gold shrink-0 mt-0.5"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span className="font-body-md text-on-surface-variant">
                      {item.address}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`/discover/${item.slug}`}
                    className={`inline-flex items-center font-label-caps text-label-caps uppercase px-6 py-3 transition-colors ${
                      isUtility
                        ? "border border-header-border text-charcoal hover:border-brand-gold hover:text-brand-gold-text"
                        : "bg-brand-gold text-charcoal hover:bg-brand-gold-light"
                    }`}
                  >
                    View Details
                  </Link>
                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-charcoal font-label-caps text-label-caps uppercase border-b border-header-border pb-1 hover:text-brand-gold-text hover:border-brand-gold transition-colors group"
                  >
                    Directions
                    <span
                      className="material-symbols-outlined ml-1.5 text-[16px] group-hover:translate-x-0.5 transition-transform"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
