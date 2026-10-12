"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * All scroll-driven motion, driven by data attributes so pages stay server components.
 * The vocabulary is the original site's Elementor entrance animations:
 *   [data-reveal="up" | "left" | "right" | "fade" | "bounce"]  plays once on entering the viewport
 *   [data-delay="0.2"]                                         optional delay in seconds
 *   [data-parallax]       photo bands drift against the scroll (pointer devices ≥768px)
 *   [data-parallax-hero]  the hero photo settles more slowly than the page
 * Without JS, or with reduced motion, every element is simply visible.
 *
 * Render it at the end of each page so its effect runs in the same commit as the page content.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    // GSAP is loaded after hydration so it never competes with first paint.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      cleanup = init(gsap, ScrollTrigger);
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return null;
}

type Gsap = typeof import("gsap").default;
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger;

const DUR = 1.1;
const from: Record<string, gsap.TweenVars> = {
  up: { y: 50 },
  left: { x: -60 },
  right: { x: 60 },
  fade: {},
  bounce: { scale: 0.3 },
};

function init(gsap: Gsap, ScrollTrigger: ST) {
  const root = document.documentElement;
  const mm = gsap.matchMedia();
  // Cache Components keeps recently visited routes mounted but hidden (React <Activity>),
  // so only animate elements that are actually rendered.
  const visible = (sel: string) => gsap.utils.toArray<HTMLElement>(sel).filter((el) => el.getClientRects().length > 0);

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
      wide: "(min-width: 768px) and (hover: hover)",
      narrow: "(max-width: 767px)",
    },
    (ctx) => {
      const { motion, reduce, wide, narrow } = ctx.conditions as Record<string, boolean>;

      if (reduce || !motion) {
        const shown = visible("[data-reveal]");
        if (shown.length) gsap.set(shown, { opacity: 1, clearProps: "transform" });
        return;
      }

      // If the no-JS failsafe already revealed everything (slow connection), don't re-hide
      // what the visitor can already see; only animate content further down the page.
      const failsafeFired = !root.classList.contains("js-motion");
      const reveals = visible("[data-reveal]").filter((el) => !failsafeFired || el.getBoundingClientRect().top > window.innerHeight);

      reveals.forEach((el) => {
        const kind = el.dataset.reveal || "up";
        // Sideways entrances would push past the screen edge on phones; they rise instead.
        const start = narrow && (kind === "left" || kind === "right") ? from.up : from[kind] ?? from.up;
        gsap.set(el, { opacity: 0, ...start });
        gsap.to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: kind === "bounce" ? 0.9 : DUR,
          ease: kind === "bounce" ? "back.out(2.2)" : "power3.out",
          delay: Number(el.dataset.delay) || 0,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Safety net: anything already above the fold's bottom edge (e.g. after a fast flick to
      // an anchor) is shown, so content can never stay invisible.
      const sweep = () => {
        const late = reveals.filter((el) => el.getBoundingClientRect().top < window.innerHeight && Number(gsap.getProperty(el, "opacity")) < 0.01);
        if (late.length) gsap.to(late, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "power2.out", overwrite: true });
      };
      ScrollTrigger.addEventListener("refresh", sweep);
      ScrollTrigger.addEventListener("scrollEnd", sweep);

      if (wide) {
        visible("[data-parallax]").forEach((layer) => {
          gsap.fromTo(
            layer,
            { yPercent: -7 },
            { yPercent: 7, ease: "none", scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
        visible("[data-parallax-hero]").forEach((layer) => {
          gsap.to(layer, {
            yPercent: 18,
            ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        });
      }

      return () => {
        ScrollTrigger.removeEventListener("refresh", sweep);
        ScrollTrigger.removeEventListener("scrollEnd", sweep);
      };
    },
  );

  root.classList.add("motion-ready");

  // Layout can shift once web fonts and lazy images arrive; recalculate trigger positions.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", refresh);
  const t = window.setTimeout(refresh, 1200);

  return () => {
    window.clearTimeout(t);
    window.removeEventListener("load", refresh);
    mm.revert();
  };
}
