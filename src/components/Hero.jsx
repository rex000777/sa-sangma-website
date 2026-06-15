import React, { memo } from "react";
import { ArrowRight } from "lucide-react";

export const Hero = memo(function Hero({ onScrollTo }) {
  return (
    <section 
      id="home" 
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: "80px" }}
      aria-labelledby="hero-title"
    >
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#0d0c0a", zIndex: -2 }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 85% 75% at 0% 50%, rgba(180, 130, 70, 0.12) 0%, transparent 60%)", zIndex: -1 }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 100% 30%, rgba(10, 8, 5, 0.8) 0%, transparent 70%)", zIndex: -1 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(0deg, #0d0c0a 0%, transparent 100%)", zIndex: -1 }} />

      {/* Atmospheric Structural Grid Lines */}
      <div style={{ position: "absolute", top: 0, right: "15%", width: "1px", height: "100%", background: "linear-gradient(180deg, transparent, rgba(200, 164, 106, 0.08) 30%, transparent 90%)", zIndex: -1 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "720px" }}>
          <span className="eyebrow">Kharkutta Bazar, Meghalaya</span>
          
          <h1 
            id="hero-title"
            className="f-serif" 
            style={{ fontSize: "calc(2.2rem + 2vw)", fontWeight: 700, color: "#f3ede3", lineHeight: 1.15, marginBottom: "24px", letterSpacing: "-0.01em" }}
          >
            Trusted Wooden Furniture <br />
            <span style={{ color: "#c8a46a", fontStyle: "italic", fontWeight: 400 }}>&amp;</span> Hardware Solutions <br />
            <span style={{ fontSize: "0.9em", fontWeight: 300 }}>Since 2013</span>
          </h1>

          <div style={{ width: "80px", height: "2px", background: "#c8a46a", marginBottom: "32px" }} />

          <p className="f-sans" style={{ fontSize: "16px", color: "#d8d0c2", lineHeight: 1.8, marginBottom: "44px", fontWeight: 300, maxWidth: "560px" }}>
            Serving homeowners, local families, and structural builders across Kharkutta and the surrounding region. Discover custom, artisan-grade indoor additions built with absolute pricing transparency.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => onScrollTo("furniture")} type="button">
              Explore Products <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
            </button>
            <button className="btn-outline" onClick={() => onScrollTo("contact")} type="button">
              Contact Matrix
            </button>
          </div>

          {/* Metric Matrix Section Block */}
          <div style={{ display: "flex", marginTop: "80px", flexWrap: "wrap", borderTop: "1px solid rgba(200, 164, 106, 0.12)", paddingTop: "32px", gap: "40px" }}>
            {[["15+", "Years in Business"], ["2013", "Established"], ["2", "Showrooms"]].map(([value, text]) => (
              <div key={text} style={{ minWidth: "120px" }}>
                <div className="f-serif" style={{ fontSize: "2.4rem", fontWeight: 700, color: "#c8a46a", lineHeight: 1 }}>{value}</div>
                <div className="f-sans" style={{ fontSize: "10px", color: "#7d7468", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "8px", fontWeight: 600 }}>{text}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
});