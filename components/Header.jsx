"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { label: "work", id: "work" },
  { label: "stack", id: "stack" },
  { label: "log", id: "log" },
  { label: "about", id: "about" },
  { label: "contact", id: "contact" },
];

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export default function Header() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(null);

  /* The inline script in layout.jsx already applied the saved theme before paint */
  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  }, []);

  /* Header background + active section from scroll position */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = null;
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile menu on Escape or when switching to desktop width */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 860 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage unavailable (private mode) — theme still applies for this visit
    }
  };

  const goTo = (id, e) => {
    const el = document.getElementById(id);
    setMenuOpen(false);
    if (!el) return; // not on the home page: let the link navigate to /#id
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", id === "home" ? "/" : `#${id}`);
  };

  const openChat = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event("open-chat"));
  };

  return (
    <header className={`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="/#home" className="header-logo" onClick={(e) => goTo("home", e)} aria-label="Charl Eduard Narvaez, home">
          <Logo />
        </a>

        <nav className={`header-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Primary navigation">
          {navLinks.map(({ label, id }, i) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={(e) => goTo(id, e)}
              className={`nav-link${active === id ? " is-active" : ""}`}
              aria-current={active === id ? "true" : undefined}
            >
              <span className="nav-num">0{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="ask-btn" onClick={openChat}>
            <span className="ask-btn-prompt" aria-hidden="true">&gt;_</span>
            ask
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className={`icon-btn burger${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
