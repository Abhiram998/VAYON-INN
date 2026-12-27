"use client";

import { useRef, useState, useEffect } from "react";

interface CarouselScrollWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export default function CarouselScrollWrapper({ children, className = "" }: CarouselScrollWrapperProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth > 768 ? clientWidth / 2 : clientWidth * 0.8;

      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`relative w-full min-w-0 max-w-full group ${className}`}>
      {/* Left Navigation Arrow (Hidden on mobile) */}
      <button
        type="button"
        onClick={() => scroll("left")}
        disabled={!canScrollLeft}
        className={`absolute left-2 lg:-left-5 top-[148px] -translate-y-1/2 z-40 w-11 h-11 rounded-full border border-header-border bg-surface text-charcoal hidden md:flex items-center justify-center transition-all duration-300 hover:bg-brand-gold hover:border-brand-gold hover:text-charcoal shadow-md disabled:opacity-0 disabled:pointer-events-none ${
          !canScrollLeft ? "opacity-0" : "opacity-90 group-hover:opacity-100"
        }`}
        aria-label="Scroll left"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
          chevron_left
        </span>
      </button>

      {/* Right Navigation Arrow (Hidden on mobile) */}
      <button
        type="button"
        onClick={() => scroll("right")}
        disabled={!canScrollRight}
        className={`absolute right-2 lg:-right-5 top-[148px] -translate-y-1/2 z-40 w-11 h-11 rounded-full border border-header-border bg-surface text-charcoal hidden md:flex items-center justify-center transition-all duration-300 hover:bg-brand-gold hover:border-brand-gold hover:text-charcoal shadow-md disabled:opacity-0 disabled:pointer-events-none ${
          !canScrollRight ? "opacity-0" : "opacity-90 group-hover:opacity-100"
        }`}
        aria-label="Scroll right"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
          chevron_right
        </span>
      </button>

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        onScroll={updateScrollButtons}
        className="flex w-full min-w-0 overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-6 pt-2 hide-scrollbar"
      >
        {children}
      </div>
    </div>
  );
}
