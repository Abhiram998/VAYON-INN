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
        className="flex flex-wrap gap-x-2 gap-y-1 mb-12 md:mb-16 border-b border-outline-variant/40"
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
              className={`relative px-3 md:px-5 py-3.5 font-label-caps text-[11px] md:text-label-caps uppercase tracking-widest transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-2 whitespace-nowrap ${
                selected
                  ? "text-brand-gold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-[10px] opacity-70">({tab.data.length})</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold transition-transform duration-300 origin-left ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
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
