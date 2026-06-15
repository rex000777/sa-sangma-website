import React, { memo } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { TOKENS } from "../constants/tokens";

export const Reveal = memo(function Reveal({ children, delay = 0, className = "" }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.05, triggerOnce: true });

  const structuralStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(24px)",
    transition: TOKENS.transitions.reveal,
    transitionDelay: `${delay}s`
  };

  return (
    <div ref={ref} className={className} style={structuralStyle}>
      {children}
    </div>
  );
});