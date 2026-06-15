import React, { memo } from "react";
import { Building2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { MILESTONES } from "../data/siteData";

export const About = memo(function About() {
  return (
    <section id="about" className="section" style={{ background: "#0d0c0a" }} aria-labelledby="about-heading">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "80px", alignItems: "start" }}>
          
          <Reveal>
            <div>
              <span className="eyebrow">Corporate History</span>
              <h2 id="about-heading" className="f-serif" style={{ fontSize: "2.6rem", fontWeight: 700, color: "#f3ede3", lineHeight: 1.2, marginBottom: "24px" }}>
                A Legacy of Quality Craftsmanship <br /> in the Garo Hills Region
              </h2>
              <div style={{ width: "50px", height: "2px", background: "#c8a46a", marginBottom: "36px" }} />
              
              <p className="f-sans" style={{ color: "#d8d0c2", fontSize: "15px", lineHeight: 1.85, marginBottom: "20px", fontWeight: 300 }}>
                Established sequentially in 2013, <strong>SA Sangma Furnishing &amp; Hardware</strong> set out to supply dependable commercial millwork options to the Kharkutta Bazar area.
              </p>
              <p className="f-sans" style={{ color: "#9a8f82", fontSize: "15px", lineHeight: 1.85, marginBottom: "40px", fontWeight: 300 }}>
                Our operations have expanded systematically from a localized timber assembly layout into two complex retail structures, blending verified carpentry methodologies with modern building hardware products.
              </p>

              {/* Sequential Structural Track Record */}
              <div style={{ display: "grid", gap: "28px" }} aria-label="Historical Milestones Timeline">
                {MILESTONES.map((milestone, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                    <div className="f-serif" style={{ color: "#c8a46a", fontSize: "1.3rem", fontWeight: 700, minWidth: "60px", lineHeight: 1.2 }}>
                      {milestone.year}
                    </div>
                    <div style={{ borderLeft: "1px solid rgba(200, 164, 106, 0.2)", paddingLeft: "20px" }}>
                      <h4 className="f-sans" style={{ color: "#f3ede3", fontWeight: 600, fontSize: "14px", marginBottom: "6px" }}>
                        {milestone.label}
                      </h4>
                      <p className="f-sans" style={{ color: "#7d7468", fontSize: "13px", lineHeight: 1.6, fontWeight: 300 }}>
                        {milestone.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Visual Presentation Area Block */}
          <Reveal delay={0.15}>
            <div style={{ position: "relative", marginTop: "20px" }}>
              <div style={{ border: "1px solid rgba(200, 164, 106, 0.15)", padding: "16px", background: "#141210" }}>
                <div style={{ width: "100%", paddingTop: "115%", background: "#1b1916", position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyCenter: "center", flexDirection: "column", color: "#7d7468", padding: "20px", textAlign: "center" }}>
                    <Building2 size={44} strokeWidth={1} style={{ marginBottom: "16px", opacity: 0.4 }} aria-hidden="true" />
                    <span className="f-sans" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}>
                      Operational Unit Profile
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Dynamic Badge Component Overlay */}
              <div 
                style={{ position: "absolute", bottom: "-24px", left: "-24px", background: "#c8a46a", color: "#0d0c0a", padding: "28px", boxShadow: "0 16px 32px rgba(0,0,0,0.4)" }} 
                className="desktop-only-block"
              >
                <div className="f-serif" style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1 }}>15+</div>
                <div className="f-sans" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginTop: "6px" }}>
                  Years of Field Operations
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
      <style>{`
        @media(min-width: 769px) { .desktop-only-block { display: block !important; } }
        @media(max-width: 768px) { .desktop-only-block { display: none !important; } }
      `}</style>
    </section>
  );
});