"use client";

import { useRef, type ReactNode } from "react";

export function ProjectCardsCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollProjects(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const firstItem = track.firstElementChild;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const distance =
      firstItem instanceof HTMLElement
        ? firstItem.getBoundingClientRect().width + gap
        : track.clientWidth;

    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div className="projects-carousel">
      <div className="projects-carousel-controls">
        <button
          type="button"
          aria-label="Proyecto anterior"
          onClick={() => scrollProjects(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          aria-label="Proyecto siguiente"
          onClick={() => scrollProjects(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div
        ref={trackRef}
        className="projects-grid"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Proyectos personales"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}
