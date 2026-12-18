"use client";

import { useEffect } from "react";

const targets = [
  ".home-redesign-heading",
  ".premium-capability",
  ".premium-system",
  ".industry-solutions h2",
  ".industry-solutions-grid > article",
  ".home-redesign-industry",
  ".home-redesign-process > li",
  ".home-redesign-product",
  ".home-redesign-office-grid > article",
  ".home-redesign-insights > *",
  ".home-redesign-faq-grid",
  ".home-redesign-cta-inner",
].join(", ");

export default function HomeScrollMotion() {
  useEffect(() => {
    const home = document.querySelector("main.home-premium");
    if (!home || !window.IntersectionObserver || !Element.prototype.animate) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const active = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      let rowTop = -Infinity;
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const { target, boundingClientRect: rect } = entry;
        observer.unobserve(target);

        // Leave restored scroll positions, jump links and focused content readable.
        if (rect.top < window.innerHeight * 0.72 || target.matches(":focus-within")) continue;
        delay = Math.abs(rect.top - rowTop) < 6 ? Math.min(delay + 65, 195) : 0;
        rowTop = rect.top;
        const lift = window.innerWidth < 760 ? 12 : 22;
        const animation = target.animate([
          { opacity: 0.3, translate: `0 ${lift}px` },
          { opacity: 1, translate: "0 0" },
        ], { duration: 520, easing: "cubic-bezier(.22,1,.36,1)", delay, fill: "backwards" });
        active.set(target, animation);
        animation.onfinish = animation.oncancel = () => { active.delete(target); };
      }
    });

    home.querySelectorAll(targets).forEach(element => observer.observe(element));
    function stop() {
      observer.disconnect();
      active.forEach(animation => animation.cancel());
      active.clear();
    }
    reduced.addEventListener("change", stop);
    return () => {
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return null;
}
