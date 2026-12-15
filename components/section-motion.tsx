"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Native document navigation also works with scripting disabled.
export function SectionMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const nodes = document.querySelectorAll<HTMLElement>("main .section > .wrap, main .closing > .wrap");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting);
      }
    }, { rootMargin: "12px 0px", threshold: 0 });
    nodes.forEach(node => observer.observe(node));
    return () => {
      observer.disconnect();
      nodes.forEach(node => delete node.dataset.inView);
    };
  }, [pathname]);
  return null;
}
