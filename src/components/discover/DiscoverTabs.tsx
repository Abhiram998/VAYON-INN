"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import {
  topPlaces,
  shoppingAndCulture,
  gettingHere,
  essentialServices,
} from "@/data/discover";
import DiscoverEditorial from "./DiscoverEditorial";

const tabs = [
  { key: "places", label: "Sightseeing & Heritage", data: topPlaces },
  { key: "experience", label: "Shopping & Culture", data: shoppingAndCulture },
  { key: "transit", label: "Getting Here", data: gettingHere },
  { key: "essential", label: "Essential Services", data: essentialServices },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function DiscoverTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("places");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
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
      {/* Tab switcher */}
      <div
        className="flex flex-wrap gap-2 mb-6 md:mb-10 border-b border-header-border pb-2"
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
              className={`relative min-h-[44px] px-4 md:px-5 py-2.5 font-label-caps text-[11px] uppercase tracking-widest transition-colors duration-200 whitespace-nowrap rounded-sm border ${
                selected
                  ? "bg-header-champagne border-header-border text-charcoal"
                  : "bg-transparent border-transparent text-on-surface-variant hover:text-charcoal hover:bg-surface-container-low"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-[10px] opacity-75">({tab.data.length})</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-gold"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      <div
        id={`tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        <DiscoverEditorial items={activeData.data} />
      </div>
    </div>
  );
}
