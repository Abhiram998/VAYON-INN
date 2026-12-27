"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive-enhancement wrapper that keeps all content 100% visible by default
 * (SSR HTML, no-JS browsers, fast scrolling, and full-page screenshots).
 * Below-the-fold sections gently settle into place once scrolled into view when motion is enabled.
 */
export default function ScrollReveal({ children, className = "", delay = 0 }: ScrollRevealProps) {
  const [settled, setSettled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // Skip animation entirely for already-visible above-the-fold content.
    if (rect.top < window.innerHeight * 0.95) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSettled(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={settled && delay > 0 ? { animationDelay: `${Math.min(delay, 240)}ms` } : undefined}
      className={`opacity-100 translate-y-0 ${settled ? "motion-safe:animate-section-settle" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
