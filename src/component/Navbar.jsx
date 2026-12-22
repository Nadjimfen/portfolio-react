import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "./LanguageContext";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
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

  return (
    <motion.nav
      className={`navbar${isScrolled ? " navbar--scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <ul>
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
    </motion.nav>
  );
}

export default Navbar;