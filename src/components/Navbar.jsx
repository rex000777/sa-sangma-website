import React, { memo, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useScrollPosition } from "../hooks/useScrollPosition";
import { useOnClickOutside } from "../hooks/useOnClickOutside";
import { NAV_LINKS } from "../data/siteData";

export const Navbar = memo(function Navbar({ menuOpen, setMenuOpen, onScrollTo }) {
  const isScrolled = useScrollPosition(52);
  const navContainerRef = useRef(null);

  useOnClickOutside(navContainerRef, () => {
    if (menuOpen) setMenuOpen(false);
  });

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, setMenuOpen]);

  const navStyles = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: isScrolled || menuOpen ? "rgba(13, 12, 10, 0.98)" : "transparent",
    borderBottom: isScrolled || menuOpen ? "1px solid rgba(200, 164, 106, 0.12)" : "1px solid transparent",
    backdropFilter: isScrolled || menuOpen ? "blur(20px)" : "none",
    WebkitBackdropFilter: isScrolled || menuOpen ? "blur(20px)" : "none",
    transition: "background 0.4s ease, border-color 0.4s ease",
  };

  return (
    <nav ref={navContainerRef} style={navStyles} aria-label="Main Site Navigation">
      <div className="container" style={{ height: "80px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        
        {/* Desktop Left Array */}
        <div style={{ display: "flex", gap: "40px" }} className="desktop-only-flex">
          {NAV_LINKS.slice(0, 2).map(({ label, id }) => (
            <button key={id} className="nav-lnk" onClick={() => onScrollTo(id)} type="button">
              {label}
            </button>
          ))}
        </div>

        {/* Core Brand Identity Signature */}
        <button 
          onClick={() => onScrollTo("home")} 
          style={{ background: "none", border: "none", cursor: "pointer", textAlign: "center", display: "block" }}
          aria-label="SA Sangma Home Portfolio"
          type="button"
        >
          <span className="f-serif" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#f3ede3", letterSpacing: "0.06em", display: "block" }}>
            SA <span style={{ color: "#c8a46a" }}>Sangma</span>
          </span>
          <span className="f-sans" style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#7d7468", textTransform: "uppercase", display: "block", marginTop: "6px", fontWeight: 600 }}>
            Furnishing &amp; Hardware
          </span>
        </button>

        {/* Desktop Right Array */}
        <div style={{ display: "flex", gap: "40px" }} className="desktop-only-flex">
          {NAV_LINKS.slice(2).map(({ label, id }) => (
            <button key={id} className="nav-lnk" onClick={() => onScrollTo(id)} type="button">
              {label}
            </button>
          ))}
        </div>

        {/* Accessibility Compliant Mobile Control Trigger */}
        <button
          id="mobile-menu-trigger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? "Close core menu" : "Open site navigation options"}
          style={{
            display: "none",
            background: "none",
            border: "1px solid rgba(200, 164, 106, 0.3)",
            color: "#c8a46a",
            padding: "8px",
            cursor: "pointer"
          }}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Structured Drawer Component Element */}
      {menuOpen && (
        <div 
          id="mobile-navigation-drawer" 
          role="region"
          aria-label="Mobile Navigation Selector"
          style={{
            background: "#0d0c0a",
            borderTop: "1px solid rgba(200, 164, 106, 0.1)",
            padding: "12px 24px 32px",
            position: "absolute",
            width: "100%",
            left: 0,
            boxShadow: "0 20px 30px rgba(0,0,0,0.9)"
          }}
        >
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              className="nav-lnk"
              onClick={() => onScrollTo(id)}
              style={{
                display: "block",
                padding: "16px 0",
                width: "100%",
                textAlign: "left",
                borderBottom: "1px solid rgba(200, 164, 106, 0.06)",
                letterSpacing: "0.15em"
              }}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(min-width: 769px) {
          .desktop-only-flex { display: flex !important; }
        }
        @media(max-width: 768px) {
          .desktop-only-flex { display: none !important; }
          #mobile-menu-trigger { display: flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </nav>
  );
});