import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "./LanguageContext";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/projects", label: t.nav.projects },
    { to: "/experience", label: t.nav.experience },
    { to: "/contact", label: t.nav.contact },
  ];
  const normalizedPath = location.pathname.toLowerCase();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <motion.nav
      className={`navbar${isScrolled ? " navbar--scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <button
        type="button"
        className="navbar-menu-button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul id="primary-navigation" className={menuOpen ? "navbar-menu navbar-menu--open" : "navbar-menu"}>
        {links.map((link) => {
          const isActive = normalizedPath === link.to;

          return (
            <li key={link.to}>
              <Link
                to={link.to}
                className={isActive ? "navbar-link navbar-link--active" : "navbar-link"}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    className="navbar-indicator"
                    layoutId="navbar-indicator"
                    transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
                  />
                )}
                <span className="navbar-label">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="navbar-actions">
        <button
          type="button"
          className="theme-switcher"
          onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
          aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
          title={theme === "dark" ? "Mode clair" : "Mode sombre"}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        </button>
        <label className="language-switcher">
          <span className="language-label">{t.nav.language}</span>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t.nav.language}
          >
            <option value="fr">FR</option>
            <option value="en">EN</option>
            <option value="ar">AR</option>
          </select>
        </label>
      </div>
    </motion.nav>
  );
}

export default Navbar;