"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

const themeKey = "portfolio-theme";

function currentTheme() {
  if (typeof document === "undefined") return "light";
  return (
    document.documentElement.dataset.theme ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
}

export default function Header({ showResume }: { showResume: boolean }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem(themeKey)) {
        setTheme(event.matches ? "dark" : "light");
      }
    };
    preference.addEventListener("change", updateSystemTheme);
    return () => preference.removeEventListener("change", updateSystemTheme);
  }, []);

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(themeKey, next);
    setTheme(next);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function links() {
    return nav.map((item) => {
      const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active ? "page" : undefined}
          className="nav-link"
          onClick={closeMenu}
        >
          {item.label}
        </Link>
      );
    });
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <div className="page-width header-bar">
        <Link href="/" className="brand" aria-label={`${site.name} home`} onClick={closeMenu}>
          <Image
            className="brand-avatar"
            src="/images/portrait-avatar.webp"
            alt=""
            width={40}
            height={40}
          />
          <span className="brand-name">{site.name}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links()}
        </nav>

        <div className="header-tools">
          {showResume && site.resumeUrl && (
            <a
              className="header-action resume-link"
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Résumé (opens in a new tab)"
            >
              Résumé <span aria-hidden="true">↗</span>
            </a>
          )}
          <button
            type="button"
            className="header-action theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            aria-pressed={theme === "dark"}
            title={`Current theme: ${theme}`}
          >
            <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            ref={menuButton}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="page-width mobile-nav"
        aria-label="Mobile navigation"
        data-open={menuOpen ? "true" : "false"}
      >
        {links()}
      </nav>
    </header>
  );
}
