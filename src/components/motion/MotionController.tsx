"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One place for all scroll-driven motion, driven by data attributes so pages stay server components:
 *   [data-reveal]     fade + rise once when entering the viewport (batched, lightly staggered)
 *   [data-clip]       image frame unmasks from the bottom, inner image settles from a slight scale
 *   [data-clip-group] its [data-clip] frames reveal as one staggered sequence from a single trigger
 *   [data-parallax]   gentle vertical drift while scrolling (≥768px, pointer devices only)
 * Without JS, or with reduced motion, every element is simply visible.
 *
 * Render it at the end of each page (not in the root layout) so its effect runs in the same
 * commit as the page's own content; otherwise GSAP can style elements before they hydrate.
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

// Motion tokens (keep REVEAL_DUR in step with --dur-reveal in globals.css).
const EASE = "power2.out";
const REVEAL_DUR = 0.9;
const CLIP_DUR = 1;
const STAGGER = 0.14;
const RISE = 24;

function init(gsap: Gsap, ScrollTrigger: ST) {
  {
    const root = document.documentElement;
    const mm = gsap.matchMedia();
    // Cache Components keeps recently visited routes mounted but hidden (React <Activity>),
    // so only animate elements that are actually rendered.
    const visible = (sel: string) =>
      gsap.utils.toArray<HTMLElement>(sel).filter((el) => el.getClientRects().length > 0);

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
        wide: "(min-width: 768px) and (hover: hover)",
      },
      (ctx) => {
        const { motion, reduce, wide } = ctx.conditions as Record<string, boolean>;

        if (reduce || !motion) {
          const shown = visible("[data-reveal]");
          if (shown.length) gsap.set(shown, { opacity: 1, y: 0, clearProps: "transform" });
          return;
        }

        // If the no-JS failsafe already revealed everything (slow connection), don't re-hide
        // what the visitor can already see; only animate content further down the page.
        const failsafeFired = !root.classList.contains("js-motion");
        const reveals = visible("[data-reveal]").filter(
          (el) => !failsafeFired || el.getBoundingClientRect().top > window.innerHeight,
        );
        // Pages without reveal targets (FAQs, contact) would otherwise log "GSAP target not found".
        if (reveals.length) gsap.set(reveals, { opacity: 0, y: RISE });
        // Safety net: anything already above the fold's bottom edge (e.g. after a fast flick
        // or a layout refresh mid-scroll) is shown, so content can never stay invisible.
        const sweep = () => {
          const late = reveals.filter(
            (el) => el.getBoundingClientRect().top < window.innerHeight && Number(gsap.getProperty(el, "opacity")) < 0.01,
          );
          if (late.length) gsap.to(late, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.05, overwrite: true });
        };
        ScrollTrigger.addEventListener("refresh", sweep);
        ScrollTrigger.addEventListener("scrollEnd", sweep);
        ScrollTrigger.batch(reveals, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: REVEAL_DUR,
              ease: EASE,
              stagger: 0.08,
              overwrite: true,
            }),
        });

        // Image unmask: the frame opens upwards while the photo settles from a slight scale.
        const unmask = (tl: ReturnType<Gsap["timeline"]>, frame: HTMLElement, at: number) => {
          tl.fromTo(
            frame,
            { clipPath: "inset(16% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: CLIP_DUR, ease: EASE },
            at,
          );
          const img = frame.querySelector("img");
          if (img) tl.fromTo(img, { scale: 1.06 }, { scale: 1, duration: CLIP_DUR + 0.25, ease: EASE }, at);
        };

        // Groups ([data-clip-group]) reveal their frames as one sequence from a single trigger,
        // in reading order, so a composition arrives together rather than tile by tile.
        const grouped = new Set<HTMLElement>();
        visible("[data-clip-group]").forEach((group) => {
          const frames = gsap.utils.toArray<HTMLElement>(group.querySelectorAll("[data-clip]")).filter((f) => f.getClientRects().length > 0);
          if (!frames.length) return;
          frames.forEach((f) => grouped.add(f));
          const tl = gsap.timeline({ scrollTrigger: { trigger: group, start: "top 82%", once: true } });
          frames.forEach((f, i) => unmask(tl, f, i * STAGGER));
        });

        visible("[data-clip]")
          .filter((f) => !grouped.has(f))
          .forEach((frame) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } });
            unmask(tl, frame, 0);
          });

        if (wide) {
          visible("[data-parallax]").forEach((layer) => {
            gsap.fromTo(
              layer,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
              },
            );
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
}
