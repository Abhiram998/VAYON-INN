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

interface DiscoverEditorialProps {
  items: DiscoverItem[];
}

export default function DiscoverEditorial({ items }: DiscoverEditorialProps) {
  return (
    <div className="space-y-0">
      {items.map((item, index) => {
        const isEven = index % 2 === 0;

        return (
          <ScrollReveal
            key={item.id}
            className="flex items-center py-12 md:py-16 gold-divider"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
              {/* Visual Column (Verified Local Photo OR Clean Icon Card) */}
              <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                <Link
                  href={`/discover/${item.slug}`}
                  className="block relative w-full aspect-[4/3] overflow-hidden bg-surface-container-high border border-outline-variant/30 rounded-sm group"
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
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-surface-container-high px-6 text-center">
                      <span
                        className="material-symbols-outlined text-5xl text-brand-gold mb-4"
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
                  <p className="mt-2 font-body-md text-[11px] text-on-surface-variant/80">
                    Photo:{" "}
                    <a
                      href={item.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand-gold transition-colors"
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
                  isEven
                    ? "lg:order-1 lg:pr-6 xl:pr-10"
                    : "lg:order-2 lg:pl-6 xl:pl-10"
                }`}
              >
                <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-3">
                  {CATEGORY_LABELS[item.category]} · {item.area}
                </span>

                <h2 className="font-headline-lg text-3xl lg:text-4xl text-primary mb-5 leading-tight">
                  <Link
                    href={`/discover/${item.slug}`}
                    className="hover:text-brand-gold transition-colors"
                  >
                    {item.name}
                  </Link>
                </h2>

                <p className="font-body-lg text-base text-on-surface-variant font-light leading-relaxed mb-7">
                  {item.description}
                </p>

                <div className="space-y-3 mb-8 text-sm">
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

                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    href={`/discover/${item.slug}`}
                    className="inline-flex items-center border border-brand-gold/50 text-brand-gold font-label-caps text-label-caps uppercase tracking-widest px-6 py-3 hover:bg-brand-gold/10 transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-on-surface-variant font-label-caps text-label-caps uppercase tracking-widest border-b border-outline-variant pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors group"
                  >
                    Directions
                    <span
                      className="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform"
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
