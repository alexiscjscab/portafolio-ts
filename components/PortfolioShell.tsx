"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { NavBar } from "@/components/NavBar";
import { Icon } from "@/components/icons";
import { MusicPlayer } from "@/components/MusicPlayer";
import { copy } from "@/data/content/es";
import { profile } from "@/data/profile";

export function PortfolioShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.dispatchEvent(
              new CustomEvent("portfolio:section", {
                detail: entry.target.id,
              }),
            );
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Ir al contenido
      </a>
      <NavBar />
      <MusicPlayer />
      {children}
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#inicio" aria-label={copy.footer.homeLabel}>
            <span className="brand-mark">ab</span>
            <span>{profile.name}</span>
          </a>
          <p>{copy.footer.tagline}</p>
          <a className="back-to-top" href="#inicio" aria-label={copy.footer.backToTop}>
            <Icon name="arrow-up" />
          </a>
        </div>
      </footer>
    </>
  );
}
