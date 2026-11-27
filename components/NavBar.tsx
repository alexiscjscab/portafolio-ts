"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { useTheme } from "@/components/ThemeProvider";
import { copy } from "@/data/content/es";

export function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleSectionChange = (event: Event) => {
      const sectionId = (event as CustomEvent<string>).detail;
      setActiveSection(sectionId);
    };

    document.addEventListener("portfolio:section", handleSectionChange);
    return () =>
      document.removeEventListener("portfolio:section", handleSectionChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Navegación principal">
        <a
          className="brand"
          href="#inicio"
          aria-label="Alexis Beas, ir al inicio"
          onClick={closeMenu}
        >
          <span className="brand-mark">ab</span>
          <span className="brand-name">alexisbeas<span>.dev</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <div
          className={`nav-content${menuOpen ? " nav-content-open" : ""}`}
          id="primary-navigation"
        >
          <ul className="nav-links">
            {copy.navigation.map((item) => (
              <li key={item.id}>
                <a
                  className={activeSection === item.id ? "nav-link nav-link-active" : "nav-link"}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Cambiar al tema ${theme === "cyber" ? "claro" : "Cyber Future"}`}
            title={`Tema actual: ${theme === "cyber" ? "Cyber Future" : "Modern Light"}`}
          >
            <Icon name={theme === "cyber" ? "sun" : "moon"} />
            <span>{theme === "cyber" ? "Claro" : "Oscuro"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
