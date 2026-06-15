import React, { useState, useCallback } from "react";
import { MessageCircle } from "lucide-react";

// Design Tokens & Global Style Layers
import "./styles/DesignSystem.css";

// Headless Data Assets
import { SEO } from "./components/SEO";

// Section Modules Block Elements
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Divisions } from "./components/Divisions";
import { Products } from "./components/Products";
import { Strengths } from "./components/Strengths";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  // High Efficiency Execution Routine for Coordinate Navigation Transitions
  const handleScrollToSection = useCallback((sectionId) => {
    setMenuOpen(false);
    const targetElement = document.getElementById(sectionId);
    
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }, []);

  return (
    <div style={{ backgroundColor: "#0d0c0a", minHeight: "100vh" }}>
      {/* Structural Fallback Engine Injector */}
      <SEO />

      {/* Accessible Fixed Communication Endpoint */}
      <a
        href="https://wa.me/918638215252"
        className="whatsapp-floating"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open instant communication link with SA Sangma customer office on WhatsApp"
      >
        <MessageCircle size={18} strokeWidth={2.5} aria-hidden="true" />
        <span className="whatsapp-label">WhatsApp Office</span>
      </a>

      {/* Global Interface Top Shell */}
      <header>
        <Navbar 
          menuOpen={menuOpen} 
          setMenuOpen={setMenuOpen} 
          onScrollTo={handleScrollToSection} 
        />
      </header>

      {/* Content Stream Container Nodes */}
      <main id="main-content">
        <Hero onScrollTo={handleScrollToSection} />
        <div className="rule-h" />
        <Divisions />
        <div className="rule-h" />
        <Products 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter} 
          onScrollTo={handleScrollToSection} 
        />
        <div className="rule-h" />
        <Strengths />
        <div className="rule-h" />
        <About />
        <div className="rule-h" />
        <Contact />
      </main>

      {/* Interface Bottom Terminal Block */}
      <Footer onScrollTo={handleScrollToSection} />
    </div>
  );
}