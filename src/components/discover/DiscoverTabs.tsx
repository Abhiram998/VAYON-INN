"use client";

import { useState, useRef, useId, type KeyboardEvent } from "react";
import {
  topPlaces,
  shoppingAndCulture,
  gettingHere,
  essentialServices,
  exploreKerala,
} from "@/data/discover";
import DiscoverEditorial from "./DiscoverEditorial";

const tabs = [
  {
    key: "places",
    label: "Sightseeing & Heritage",
    subtitle: "Historic landmarks, waterfronts, and heritage sites across Kochi.",
    data: topPlaces,
  },
  {
    key: "experience",
    label: "Shopping & Culture",
    subtitle: "Retail destinations and evening cultural performances in Kochi.",
    data: shoppingAndCulture,
  },
  {
    key: "transit",
    label: "Getting Here",
    subtitle: "Kochi Metro stations, railway termini, mobility hub, and airport.",
    data: gettingHere,
  },
  {
    key: "essential",
    label: "Essential Services",
    subtitle: "Nearby hospitals and emergency medical centres close to Vennala.",
    data: essentialServices,
  },
  {
    key: "kerala",
    label: "Explore Kerala",
    subtitle:
      "Wider Kerala travel suggestions well outside Kochi city limits — ideal for day trips or multi-day itineraries. VAYON INN does not operate tour packages or guaranteed transport.",
    data: exploreKerala,
  },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function DiscoverTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("places");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectId = useId();
  const activeData = tabs.find((t) => t.key === activeTab)!;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(tabs[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div>
      {/* Mobile & Tablet Category Selector (clean champagne dropdown before tabs become cramped) */}
      <div className="lg:hidden mb-6">
        <label
          htmlFor={selectId}
          className="block font-label-caps text-[10px] uppercase tracking-[0.2em] text-brand-gold-text mb-2"
        >
          Explore by Category
        </label>
        <div className="relative">
          <select
            id={selectId}
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as TabKey)}
            className="w-full min-h-[48px] appearance-none bg-header-champagne text-charcoal font-body-md text-sm font-medium pl-4 pr-11 py-3 rounded-sm shadow-[0_2px_10px_rgba(44,34,20,0.05)] focus:outline-none focus-visible:outline-2 focus-visible:outline-brand-gold-text cursor-pointer"
          >
            {tabs.map((tab) => (
              <option key={tab.key} value={tab.key}>
                {tab.label} ({tab.data.length})
              </option>
            ))}
          </select>
          <span
            className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[22px] text-brand-gold-text"
            style={{ fontVariationSettings: "'FILL' 0" }}
            aria-hidden="true"
          >
            expand_more
          </span>
        </div>
      </div>

      {/* Desktop Luxury Editorial Horizontal Text Tabs (single balanced row, no boxes/pills) */}
      <div className="hidden lg:block mb-8">
        <div
          className="flex items-center justify-between gap-6 border-b border-charcoal/10"
          role="tablist"
          aria-label="Destination categories"
        >
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`tabpanel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative py-3.5 font-label-caps text-[11px] xl:text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  selected
                    ? "text-charcoal font-semibold"
                    : "text-on-surface-variant/85 hover:text-brand-gold-text font-medium"
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold transition-transform duration-300 origin-center ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Summary + Compact Routing Disclaimer */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-6 mb-7">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h2 className="font-headline-md text-2xl md:text-[26px] text-charcoal">
              {activeData.label}
            </h2>
            <span className="font-label-caps text-[10px] uppercase tracking-[0.18em] text-brand-gold-text">
              {activeData.data.length} {activeData.data.length === 1 ? "destination" : "destinations"}
            </span>
          </div>
          <p className="font-body-md text-sm text-on-surface-variant font-light mt-1 max-w-3xl">
            {activeData.subtitle}
          </p>
        </div>
      </div>

      {/* Tab / Category Content Panel */}
      <div
        id={`tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        <DiscoverEditorial items={activeData.data} />
      </div>

      {/* Compact, accessible travel-information note near distances */}
      <aside
        aria-label="Travel distance information"
        className="mt-10 p-5 md:p-6 bg-surface-container-low rounded-sm flex items-start gap-3"
      >
        <span
          className="material-symbols-outlined text-[18px] text-brand-gold shrink-0 mt-0.5"
          style={{ fontVariationSettings: "'FILL' 0" }}
          aria-hidden="true"
        >
          info
        </span>
        <p className="font-body-md text-xs text-on-surface-variant font-light leading-relaxed">
          Road distances are calculated via OpenStreetMap routing from our Vennala, Kochi location pin. Drive times are approximate estimates — hill roads, monsoons, and live city traffic can change actual journey durations. Please verify opening hours, ticket fees, and seasonal conditions directly before travelling.
        </p>
      </aside>
    </div>
  );
}
