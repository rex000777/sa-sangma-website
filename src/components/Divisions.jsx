import React, { memo } from "react";
import { Armchair, DoorOpen, ChevronRight, Hammer, Package } from "lucide-react";
import { Reveal } from "./Reveal";

export const Divisions = memo(function Divisions() {
  return (
    <section className="section" style={{ background: "#0d0c0a" }} aria-labelledby="divisions-title">
      <div className="container">
        
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="eyebrow">Our Showroom Ecosystem</span>
            <h2 id="divisions-title" className="f-serif" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#f3ede3" }}>
              Two Professional Facilities, One Standard
            </h2>
            <div className="divider" />
          </div>
        </Reveal>

        <div className="grid-responsive grid-2">
          {/* Unit One: SA Furnishing */}
          <Reveal delay={0.1}>
            <article id="furniture" className="card-premium">
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #c8a46a, transparent)" }} />
              <div className="icon-container"><Armchair size={22} strokeWidth={1.5} /></div>
              
              <h3 className="f-serif" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#f3ede3", marginBottom: "6px" }}>
                SA Furnishing
              </h3>
              <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "28px" }}>Premium Solid Timber Work</p>

              <ul style={{ listStyle: "none" }} aria-label="SA Furnishing Key Offerings">
                {["All Structural Sofa Variants", "King & Queen Wooden Bed Frames", "Premium Loungers & Tables", "Wardrobes & Custom Cabinetry", "Architectural Timber Layouts"].map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderBottom: "1px solid rgba(200, 164, 106, 0.05)", fontSize: "14px", color: "#d8d0c2", fontWeight: 300 }}>
                    <ChevronRight size={12} style={{ color: "#c8a46a", flexShrink: 0 }} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: "32px", padding: "16px", background: "rgba(200,164,106,0.02)", border: "1px solid rgba(200,164,106,0.12)" }}>
                <p className="f-sans" style={{ fontSize: "12px", color: "#c8a46a", display: "flex", alignItems: "center", gap: "10px", fontWeight: 500 }}>
                  <Hammer size={14} strokeWidth={2} aria-hidden="true" /> Custom architectural specifications met accurately
                </p>
              </div>
            </article>
          </Reveal>

          {/* Unit Two: Sangma Hardware */}
          <Reveal delay={0.2}>
            <article id="hardware" className="card-premium">
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #c8a46a, transparent)" }} />
              <div className="icon-container"><DoorOpen size={22} strokeWidth={1.5} /></div>
              
              <h3 className="f-serif" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#f3ede3", marginBottom: "6px" }}>
                Sangma Hardware
              </h3>
              <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "28px" }}>Structural Openings, Glass &amp; Plies</p>

              <ul style={{ listStyle: "none" }} aria-label="Sangma Hardware Structural Core Supply">
                {["Solid Flush & Engineered Panel Doors", "Toughened Window & Decorative Profiles", "Architectural Silvering & Mirror Formats", "Heavy-Duty Construction Plywood", "Interior Architectural Sheet Grades"].map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderBottom: "1px solid rgba(200, 164, 106, 0.05)", fontSize: "14px", color: "#d8d0c2", fontWeight: 300 }}>
                    <ChevronRight size={12} style={{ color: "#c8a46a", flexShrink: 0 }} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: "32px", padding: "16px", background: "rgba(200,164,106,0.02)", border: "1px solid rgba(200,164,106,0.12)" }}>
                <p className="f-sans" style={{ fontSize: "12px", color: "#c8a46a", display: "flex", alignItems: "center", gap: "10px", fontWeight: 500 }}>
                  <Package size={14} strokeWidth={2} aria-hidden="true" /> Premium Ceramic Floor System Integration — Incoming
                </p>
              </div>
            </article>
          </Reveal>
        </div>

      </div>
    </section>
  );
});