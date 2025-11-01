import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./navbar.css";

const navLinks = [
  { name: { en: "Home", ta: "முகப்பு" }, path: "/" },
  { name: { en: "Simplifier", ta: "எளிமைப்படுத்தி" }, path: "/simplifier" },
  { name: { en: "History", ta: "வரலாறு" }, path: "/history" },
  { name: { en: "About", ta: "பற்றி" }, path: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <img src="public/assets/logo.png" alt="Logo" className="navbar-logo-img" />
          <span className="navbar-logo-text">Medical Term Simplifier</span>
        </div>
        <div className="navbar-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                "navbar-link" + (isActive ? " active" : "")
              }
              end={link.path === "/"}
            >
              {link.name[lang]}
            </NavLink>
          ))}
        </div>
        <div className="navbar-actions">
          <div className="lang-toggle">
            <button
              className={`lang-btn${lang === "en" ? " selected" : ""}`}
              onClick={() => setLang("en")}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              className={`lang-btn${lang === "ta" ? " selected" : ""}`}
              onClick={() => setLang("ta")}
              aria-label="Switch to Tamil"
            >
              TA
            </button>
          </div>
          <a href="/get-started" className="cta-btn">
            Get started
          </a>
        </div>
        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggle-icon">
            {open ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e0e7ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e0e7ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </span>
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="navbar-mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                "navbar-link" + (isActive ? " active" : "")
              }
              end={link.path === "/"}
              onClick={() => setOpen(false)}
            >
              {link.name[lang]}
            </NavLink>
          ))}
          <div className="lang-toggle-mobile">
            <button
              className={`lang-btn${lang === "en" ? " selected" : ""}`}
              onClick={() => setLang("en")}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              className={`lang-btn${lang === "ta" ? " selected" : ""}`}
              onClick={() => setLang("ta")}
              aria-label="Switch to Tamil"
            >
              TA
            </button>
          </div>
          <a href="/get-started" className="cta-btn-mobile">
            Get started
          </a>
        </div>
      )}
    </nav>
  );
}