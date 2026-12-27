"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hotelConfig } from "@/data/hotel";

const NAV_LINKS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/rooms", label: "Rooms", match: (p: string) => p.startsWith("/rooms") },
  { href: "/gallery", label: "Gallery", match: (p: string) => p === "/gallery" },
  { href: "/discover", label: "Destinations", match: (p: string) => p.startsWith("/discover") },
  { href: "/contact", label: "Contact", match: (p: string) => p === "/contact" },
] as const;

export default function TopNavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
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

  // Preserve homepage header treatment; apply opaque warm champagne-ivory (#F0E8DB)
  // with subtle border (#D9CBB5) and restrained shadow on all internal routes.
  const navSurfaceClass = isHome
    ? scrolled || isOpen
      ? "bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm"
      : "bg-transparent border-b border-transparent"
    : "header-champagne";

  const mobileMenuSurfaceClass = isHome
    ? "bg-surface border-b border-outline-variant/30 shadow-lg"
    : "bg-header-champagne border-b border-header-border shadow-[0_3px_12px_rgba(44,34,20,0.06)]";

  return (
    <nav
      data-header-variant={isHome ? "home" : "internal-champagne"}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ease-in-out ${navSurfaceClass}`}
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
          {NAV_LINKS.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`pb-1 text-sm font-normal tracking-wide whitespace-nowrap transition-colors duration-300 ${
                  active
                    ? "text-brand-gold-text border-b border-brand-gold font-medium"
                    : "text-charcoal/80 hover:text-brand-gold-text"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/rooms"
          className="hidden lg:inline-flex shrink-0 whitespace-nowrap bg-brand-gold text-charcoal px-7 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-brand-gold-light transition-colors"
        >
          Explore Rooms
        </Link>

        <button
          ref={toggleButtonRef}
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 text-charcoal hover:text-brand-gold-text transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 0" }}
            aria-hidden="true"
          >
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-navigation-menu"
          className={`lg:hidden absolute top-full left-0 w-full py-4 flex flex-col px-margin-mobile ${mobileMenuSurfaceClass}`}
        >
          {NAV_LINKS.map((link, index) => {
            const active = link.match(pathname);
            const isLast = index === NAV_LINKS.length - 1;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`py-3.5 text-base transition-colors ${
                  isLast ? "" : isHome ? "border-b border-outline-variant/20" : "border-b border-header-border/70"
                } ${
                  active
                    ? "text-brand-gold-text font-medium"
                    : "text-charcoal/85 hover:text-brand-gold-text"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/rooms"
            className="w-full mt-4 text-center bg-brand-gold text-charcoal px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest transition-colors hover:bg-brand-gold-light"
            onClick={() => setIsOpen(false)}
          >
            Explore Rooms
          </Link>
        </div>
      )}
    </nav>
  );
}
