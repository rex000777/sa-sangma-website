import { useState, useEffect, useRef } from "react";

export function useIntersectionObserver(options = {}) {
  const { threshold = 0.1, root = null, rootMargin = "0px" } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (options.triggerOnce) observer.unobserve(currentElement);
      } else if (!options.triggerOnce) {
        setIsIntersecting(false);
      }
    }, { threshold, root, rootMargin });

    observer.observe(currentElement);
    return () => {
      if (currentElement && !options.triggerOnce) {
        observer.unobserve(currentElement);
      }
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, options.triggerOnce]);

  return [elementRef, isIntersecting];
}