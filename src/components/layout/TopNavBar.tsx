"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hotelConfig } from "@/data/hotel";

export default function TopNavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when resizing into desktop navigation breakpoint (lg: 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    mq.addEventListener("change", handleChange);
    window.addEventListener("resize", handleResize);
    return () => {
      mq.removeEventListener("change", handleChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Close mobile menu on Escape and return focus to toggle button
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 border-b transition-all duration-500 ease-in-out ${
        scrolled || isOpen
          ? "bg-surface/90 backdrop-blur-xl border-outline-variant/30 shadow-sm"
          : "bg-transparent border-transparent"
      }`}
      aria-label="Main Navigation"
    >
      <div className="flex justify-between items-center gap-4 px-margin-mobile lg:px-margin-desktop py-5 lg:py-6 w-full max-w-[var(--spacing-container-max)] mx-auto relative">
        <Link
          href="/"
          className="flex flex-col items-start shrink-0 whitespace-nowrap"
          onClick={() => setIsOpen(false)}
        >
          <span className="font-display-lg text-2xl sm:text-headline-md tracking-tighter gold-shimmer whitespace-nowrap">
            {hotelConfig.name}
          </span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant whitespace-nowrap">
            {hotelConfig.brand}
          </span>
        </Link>

        <div className="hidden lg:flex items-center space-x-8 shrink-0">
          <Link
            href="/"
            className={`pb-1 whitespace-nowrap transition-colors duration-300 ${
              pathname === "/"
                ? "text-brand-gold border-b border-brand-gold"
                : "text-on-surface-variant hover:text-brand-gold"
            }`}
          >
            Home
          </Link>
          <Link
            href="/rooms"
            className={`pb-1 whitespace-nowrap transition-colors duration-300 ${
              pathname.startsWith("/rooms")
                ? "text-brand-gold border-b border-brand-gold"
                : "text-on-surface-variant hover:text-brand-gold"
            }`}
          >
            Rooms
          </Link>
          <Link
            href="/gallery"
            className={`pb-1 whitespace-nowrap transition-colors duration-300 ${
              pathname === "/gallery"
                ? "text-brand-gold border-b border-brand-gold"
                : "text-on-surface-variant hover:text-brand-gold"
            }`}
          >
            Gallery
          </Link>
          <Link
            href="/discover"
            className={`pb-1 whitespace-nowrap transition-colors duration-300 ${
              pathname.startsWith("/discover")
                ? "text-brand-gold border-b border-brand-gold"
                : "text-on-surface-variant hover:text-brand-gold"
            }`}
          >
            Destinations
          </Link>
          <Link
            href="/contact"
            className={`pb-1 whitespace-nowrap transition-colors duration-300 ${
              pathname === "/contact"
                ? "text-brand-gold border-b border-brand-gold"
                : "text-on-surface-variant hover:text-brand-gold"
            }`}
          >
            Contact
          </Link>
        </div>

        <Link
          href="/rooms"
          className="hidden lg:inline-flex shrink-0 whitespace-nowrap bg-brand-gold text-white px-7 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-surface-variant transition-colors"
        >
          Explore Rooms
        </Link>

        <button
          ref={toggleButtonRef}
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 text-primary"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden absolute top-full left-0 w-full bg-surface border-b border-outline-variant/30 shadow-lg py-4 flex flex-col px-margin-mobile"
        >
          <Link
            href="/"
            className="py-3 text-on-surface-variant hover:text-brand-gold transition-colors border-b border-outline-variant/20"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/rooms"
            className="py-3 text-on-surface-variant hover:text-brand-gold transition-colors border-b border-outline-variant/20"
            onClick={() => setIsOpen(false)}
          >
            Rooms
          </Link>
          <Link
            href="/gallery"
            className="py-3 text-on-surface-variant hover:text-brand-gold transition-colors border-b border-outline-variant/20"
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </Link>
          <Link
            href="/discover"
            className="py-3 text-on-surface-variant hover:text-brand-gold transition-colors border-b border-outline-variant/20"
            onClick={() => setIsOpen(false)}
          >
            Destinations
          </Link>
          <Link
            href="/contact"
            className="py-3 text-on-surface-variant hover:text-brand-gold transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/rooms"
            className="w-full mt-4 text-center bg-brand-gold text-white px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest transition-colors hover:bg-on-surface-variant"
            onClick={() => setIsOpen(false)}
          >
            Explore Rooms
          </Link>
        </div>
      )}
    </nav>
  );
}
