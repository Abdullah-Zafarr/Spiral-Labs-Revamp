"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const selector = ".reveal, .reveal-lines, .draw-path";

    if (prefersReducedMotion) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        el.classList.add("is-visible");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const observeElements = () => {
      const elements = document.querySelectorAll<HTMLElement>(selector);
      elements.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          // If already well within the initial viewport above fold, trigger on next frame
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            requestAnimationFrame(() => {
              el.classList.add("is-visible");
            });
          } else {
            io.observe(el);
          }
        }
      });
    };

    // Initial pass
    const initTimer = setTimeout(observeElements, 20);

    // Watch for dynamically rendered elements (e.g. category filter changes in FAQ / Blog)
    const mo = new MutationObserver(() => {
      observeElements();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Subtle scroll-linked parallax for elements with [data-parallax]
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const scrollY = window.scrollY;
        const parallaxNodes = document.querySelectorAll<HTMLElement>("[data-parallax]");
        parallaxNodes.forEach((node) => {
          const speed = parseFloat(node.dataset.parallax || "0.08");
          const rect = node.getBoundingClientRect();
          const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
          // If near top hero, use scrollY directly for smooth drift
          if (node.dataset.parallaxMode === "hero") {
            const y = Math.min(scrollY * speed, 120);
            node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
          } else {
            const y = Math.max(-40, Math.min(40, centerOffset * -speed));
            node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
          }
        });
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(initTimer);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return null;
}
