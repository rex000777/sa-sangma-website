import React, { memo } from "react";
import { Reveal } from "./Reveal";
import { STRENGTHS } from "../data/siteData";

export const Strengths = memo(function Strengths() {
  return (
    <section className="section" style={{ background: "linear-gradient(180deg, #0d0c0a 0%, #141210 100%)" }} aria-labelledby="strengths-title">
      <div className="container">
        
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="eyebrow">Enterprise Benchmarks</span>
            <h2 id="strengths-title" className="f-serif" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#f3ede3" }}>
              The Pillars of Our Craft
            </h2>
            <div className="divider" />
            <p className="f-sans" style={{ color: "#7d7468", fontSize: "14px", marginTop: "20px", fontWeight: 300, maxWidth: "520px", margin: "20px auto 0" }}>
              Why procurement professionals and residential coordinators prioritize SA Sangma in the Garo Hills network.
            </p>
          </div>
        </Reveal>

        <div className="grid-responsive grid-3">
          {STRENGTHS.map(({ Icon, title, desc }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div style={{ background: "rgba(20, 18, 16, 0.6)", border: "1px solid rgba(200,164,106,0.06)", padding: "36px 28px", height: "100%" }}>
                <div style={{ color: "#c8a46a", marginBottom: "20px" }}>
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="f-serif" style={{ fontSize: "1.25rem", fontWeight: 600, color: "#f3ede3", marginBottom: "12px" }}>
                  {title}
                </h3>
                <p className="f-sans" style={{ fontSize: "13.5px", color: "#7d7468", lineHeight: 1.75, fontWeight: 300 }}>
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
});