import React, { memo, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { PRODUCTS } from "../data/siteData";

export const Products = memo(function Products({ activeFilter, setActiveFilter, onScrollTo }) {
  const processedProducts = useMemo(() => {
    if (activeFilter === "all") return PRODUCTS;
    return PRODUCTS.filter(p => p.cat === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section" style={{ background: "#141210" }} aria-labelledby="products-heading">
      <div className="container">
        
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span className="eyebrow">Inventory Overview</span>
            <h2 id="products-heading" className="f-serif" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#f3ede3" }}>
              Architectural Product Supply Matrix
            </h2>
            <div className="divider" />
          </div>
        </Reveal>

        {/* Accessibility Compliant Dynamic Filter Tab Bar List */}
        <Reveal delay={0.05}>
          <div role="tablist" aria-label="Product Catalog Filters" style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "48px", flexWrap: "wrap" }}>
            {[["all", "All Items"], ["furniture", "Furniture Unit"], ["hardware", "Hardware Store"]].map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeFilter === key}
                className={`filter-pill ${activeFilter === key ? "active" : ""}`}
                onClick={() => setActiveFilter(key)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Catalog Grid View Container */}
        <div className="grid-responsive grid-4" aria-live="polite">
          {processedProducts.map(({ name, Icon, desc }, index) => (
            <Reveal key={name} delay={index * 0.04}>
              <div style={{ background: "#0d0c0a", border: "1px solid rgba(200,164,106,0.06)", padding: "32px 24px", height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ color: "#c8a46a", marginBottom: "20px" }}>
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="f-serif" style={{ fontSize: "1.25rem", fontWeight: 600, color: "#f3ede3", marginBottom: "10px" }}>
                  {name}
                </h3>
                <p className="f-sans" style={{ fontSize: "13.5px", color: "#7d7468", lineHeight: 1.7, fontWeight: 300, flexGrow: 1 }}>
                  {desc}
                </p>
                <div style={{ marginTop: "24px", width: "30px", height: "1px", background: "#c8a46a", opacity: 0.4 }} />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Global Request Structural Interceptor */}
        <Reveal delay={0.1}>
          <div style={{ marginTop: "56px", padding: "32px", background: "#1b1916", border: "1px solid rgba(200, 164, 106, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "32px", flexWrap: "wrap" }}>
            <div style={{ maxWidth: "680px" }}>
              <p className="f-sans" style={{ fontSize: "14.5px", color: "#d8d0c2", fontWeight: 300, lineHeight: 1.65 }}>
                Can't find a specific pattern profile variant? <span style={{ color: "#c8a46a", fontWeight: 500 }}>We accept complete personalized millwork assignments drafted to structural blue layouts.</span>
              </p>
            </div>
            <button className="btn-primary" onClick={() => onScrollTo("contact")} style={{ whiteSpace: "nowrap" }} type="button">
              File Specification Request <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
});