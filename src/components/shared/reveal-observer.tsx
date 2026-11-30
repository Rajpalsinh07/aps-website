"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const show = (el: Element) => el.classList.add("is-visible");

/**
 * Adds `is-visible` to [data-reveal] elements as they enter the viewport.
 *
 * Safety nets, so content can never stay hidden:
 * - elements already on screen (first view, or a #anchor jump) are shown
 *   straight away without waiting for an observer callback;
 * - without IntersectionObserver everything is shown;
 * - everything is shown before printing.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")];
    const showAll = () => document.querySelectorAll("[data-reveal]").forEach(show);
    window.addEventListener("beforeprint", showAll);

    if (!("IntersectionObserver" in window)) {
      showAll();
      return () => window.removeEventListener("beforeprint", showAll);
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) show(el);
      else io.observe(el);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("beforeprint", showAll);
    };
  }, [pathname]);

  return null;
}
