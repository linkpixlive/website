import { useEffect } from "react";

/**
 * Revela elementos marcados com `data-reveal` ao entrarem na viewport.
 * O CSS deixa os elementos ocultos por padrão; sem JS o `<noscript>` da
 * landing os mostra, e `prefers-reduced-motion` também os mostra direto.
 */
export function useScrollReveal() {
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}
