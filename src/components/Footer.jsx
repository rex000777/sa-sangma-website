import React, { memo } from "react";
import { Award } from "lucide-react";
import { NAV_LINKS } from "../data/siteData";

export const Footer = memo(function Footer({ onScrollTo }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "#0d0c0a", padding: "80px 0 40px", borderTop: "1px solid rgba(200, 164, 106, 0.1)" }} aria-label="Corporate Footer Registry">
      <div className="container">
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "56px" }}>
          
          <div style={{ gridColumn: "span 2" }} className="brand-column-span">
            <div className="f-serif" style={{ fontSize: "1.6rem", fontWeight: 700, color: "#f3ede3", marginBottom: "16px" }}>
              SA Sangma
            </div>
            <p className="f-sans" style={{ color: "#7d7468", fontSize: "13.5px", lineHeight: 1.7, maxWidth: "300px", fontWeight: 300 }}>
              Premium timber millwork operations and architectural hardware deployments engineered within the Garo Hills region since 2013.
            </p>
          </div>

          <div>
            <h3 className="f-sans" style={{ fontSize: "11px", fontWeight: 700, color: "#c8a46a", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "24px" }}>
              Internal Navigation
            </h3>
            <ul style={{ listStyle: "none", display: "grid", gap: "14px" }}>
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button 
                    onClick={() => onScrollTo(id)} 
                    className="nav-lnk" 
                    style={{ fontSize: "13px", textTransform: "none", letterSpacing: "normal" }}
                    type="button"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="f-sans" style={{ fontSize: "11px", fontWeight: 700, color: "#c8a46a", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "24px" }}>
              Regional Hubs
            </h3>
            <p className="f-sans" style={{ color: "#7d7468", fontSize: "13px", lineHeight: 1.8, fontWeight: 300 }}>
              Kharkutta Bazar Commercial Zone<br />
              North Garo Hills District<br />
              Meghalaya State — 794110
            </p>
          </div>

          <div>
            <h3 className="f-sans" style={{ fontSize: "11px", fontWeight: 700, color: "#c8a46a", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "24px" }}>
              Quality Frameworks
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#d8d0c2" }}>
              <Award size={18} style={{ color: "#c8a46a" }} aria-hidden="true" />
              <span className="f-sans" style={{ fontSize: "13px", fontWeight: 500 }}>Verified Local Hardwood Standard</span>
            </div>
          </div>

        </div>

        <div className="rule-h" style={{ marginBottom: "32px" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <p className="f-sans" style={{ color: "#7d7468", fontSize: "12px", fontWeight: 300 }}>
            &copy; {currentYear} SA Sangma Furnishing &amp; Hardware. All structural registry nodes preserved.
          </p>
          <p className="f-sans" style={{ color: "#7d7468", fontSize: "12px", letterSpacing: "0.05em" }}>
            Kharkutta, North Garo Hills Portfolio Integration Node
          </p>
        </div>

      </div>
      <style>{`
        @media(max-width: 640px) {
          .brand-column-span { grid-column: span 1 !important; }
        }
      `}</style>
    </footer>
  );
});