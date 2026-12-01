"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky mobile enquiry bar on product pages. It slides away while the
 * product's own action buttons (`#product-actions`) are on screen, so the
 * visitor never sees the same three buttons twice. Without JavaScript it simply
 * stays visible.
 */
export function EnquiryBar({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("product-actions");
    if (!target || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      // Treat the buttons as "visible" only once they clear the bar itself.
      rootMargin: "0px 0px -72px 0px",
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Hidden bars must not be reachable by keyboard or screen readers.
    ref.current?.toggleAttribute("inert", hidden);
  }, [hidden]);

  return (
    <div
      ref={ref}
      data-enquiry-bar
      aria-hidden={hidden || undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-3 py-2.5 shadow-overlay backdrop-blur transition-transform duration-200 ease-(--ease-brand) lg:hidden print:hidden",
        hidden && "translate-y-full",
      )}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      {children}
    </div>
  );
}
