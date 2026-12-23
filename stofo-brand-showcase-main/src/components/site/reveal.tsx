import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 || !("IntersectionObserver" in window)) {
      element.dataset["reveal"] = "true";
      element.dataset["revealed"] = "true";
      return;
    }

    element.dataset["reveal"] = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.dataset["revealed"] = "true";
          observer.unobserve(element);
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={className ? `reveal-shell ${className}` : "reveal-shell"}>
      {children}
    </div>
  );
}
