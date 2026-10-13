"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * All scroll-driven motion, driven by data attributes so pages stay server components.
 * Entrances play once on entering the viewport:
 *   [data-reveal="up" | "left" | "right" | "fade" | "bounce"]  the original site's Elementor entrances
 *   [data-reveal="curtain" | "wipe-left" | "wipe-right"]        photo uncovers behind a moving edge while it settles
 *   [data-reveal="zoom"]                                        grows in from slightly smaller
 *   [data-delay="0.2"]                                          optional delay in seconds
 *   [data-split]   a SplitWords title: words rise out of their masks, then the wave mark draws
 * Scrubbed with the scroll:
 *   [data-parallax]         photo bands drift against the scroll (pointer devices ≥768px)
 *   [data-parallax-hero]    the hero photo settles more slowly than the page; [data-hero-content] lifts away
 *   [data-band]             photo bands open out from an inset window to full bleed
 *   [data-marquee]          a word band that drifts sideways and follows the scroll's speed and direction
 *   [data-scroll-progress]  the reading-progress line along the top edge
 * Without JS, or with reduced motion, every element is simply visible and still.
 *
 * Render it at the end of each page so its effect runs in the same commit as the page content.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    // GSAP is loaded after hydration so it never competes with first paint.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(
      ([{ default: gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        smoothScroll(gsap, ScrollTrigger, Lenis);
        cleanup = init(gsap, ScrollTrigger);
      },
    );
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return null;
}

type Gsap = typeof import("gsap").default;
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type LenisCtor = typeof import("lenis").default;

/**
 * Mouse wheels move the page in coarse notches, so every scrubbed effect stepped with them.
 * Lenis eases wheel input into a continuous glide, driven by GSAP's own ticker so ScrollTrigger
 * reads the same frame. Touch keeps native scrolling. Created once and kept across routes.
 */
let lenis: InstanceType<LenisCtor> | undefined;
function smoothScroll(gsap: Gsap, ScrollTrigger: ST, Lenis: LenisCtor) {
  if (lenis || !window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)").matches) return;
  // anchors: in-page links glide too (respecting scroll-padding-top); autoToggle: pauses while
  // something sets overflow:hidden on <html>; allowNestedScroll: scrollable panels keep the wheel;
  // stopInertiaOnNavigate: a route change never inherits a glide from the previous page.
  lenis = new Lenis({ lerp: 0.1, anchors: true, autoToggle: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const DUR = 1.1;
const from: Record<string, gsap.TweenVars> = {
  up: { y: 50 },
  left: { x: -60 },
  right: { x: 60 },
  fade: {},
  bounce: { scale: 0.3 },
  zoom: { scale: 0.86 },
};
// Clip shapes a photo is uncovered from; the visible edge travels until it fills the frame.
const clipFrom: Record<string, string> = {
  curtain: "inset(100% 0% 0% 0%)",
  "wipe-left": "inset(0% 100% 0% 0%)",
  "wipe-right": "inset(0% 0% 0% 100%)",
};
const CLIP_FULL = "inset(0% 0% 0% 0%)";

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
        if (shown.length) gsap.set(shown, { opacity: 1, clearProps: "transform,clipPath" });
        return;
      }

      // If the no-JS failsafe already revealed everything (slow connection), don't re-hide
      // what the visitor can already see; only animate content further down the page.
      const failsafeFired = !root.classList.contains("js-motion");
      const pending = (sel: string) => visible(sel).filter((el) => !failsafeFired || el.getBoundingClientRect().top > window.innerHeight);

      // Every entrance is a paused timeline that its trigger plays; the sweep below can finish it.
      const entrances: { el: HTMLElement; tl: gsap.core.Timeline }[] = [];
      const entrance = (el: HTMLElement, delay = 0, start = "top 90%") => {
        const tl = gsap.timeline({ paused: true, delay });
        ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => void tl.play() });
        entrances.push({ el, tl });
        return tl;
      };

      pending("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "up";
        const delay = Number(el.dataset.delay) || 0;

        if (kind in clipFrom) {
          // Phones stack everything, so every photo uncovers upwards there.
          const clip = narrow ? clipFrom.curtain : clipFrom[kind];
          const imgs = el.querySelectorAll("img");
          const copy = kind === "curtain" ? el.querySelectorAll(".tile h3, .tile-rule, .tile p") : [];
          gsap.set(el, { opacity: 1, clipPath: clip });
          // .tile img has a CSS transform transition for hover; it would lag every GSAP frame.
          gsap.set(imgs, { transition: "none" });
          if (copy.length) gsap.set(copy, { opacity: 0, y: 24 });
          const tl = entrance(el, delay, "top 92%")
            .to(el, { clipPath: CLIP_FULL, duration: 1.25, ease: "expo.inOut", clearProps: "clipPath" })
            .fromTo(imgs, { scale: 1.28 }, { scale: 1, duration: 1.7, ease: "power3.out", clearProps: "transform,transition" }, 0);
          if (copy.length) tl.to(copy, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: "transform" }, 0.65);
          return;
        }

        // Sideways entrances would push past the screen edge on phones; they rise instead.
        const start = narrow && (kind === "left" || kind === "right") ? from.up : from[kind] ?? from.up;
        gsap.set(el, { opacity: 0, ...start });
        entrance(el, delay).to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: kind === "bounce" ? 0.9 : DUR,
          ease: kind === "bounce" ? "back.out(2.2)" : kind === "zoom" ? "expo.out" : "power3.out",
        });
      });

      pending("[data-split]").forEach((heading) => {
        const words = heading.querySelectorAll(".word-inner");
        const wave = heading.parentElement?.querySelector(".wave-draw path");
        gsap.set(words, { y: 0, yPercent: 105 });
        const tl = entrance(heading, 0, "top 88%").to(words, { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.07 });
        if (wave) {
          gsap.set(wave, { strokeDashoffset: 1 });
          tl.to(wave, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, "-=0.55");
        }
      });

      // Safety net: anything already above the fold's bottom edge (e.g. after a fast flick to
      // an anchor) is played through quickly, so content can never stay invisible.
      const sweep = () => {
        entrances.forEach(({ el, tl }) => {
          if (tl.progress() === 0 && !tl.isActive() && el.getBoundingClientRect().top < window.innerHeight) tl.timeScale(2.5).play();
        });
      };
      ScrollTrigger.addEventListener("refresh", sweep);
      ScrollTrigger.addEventListener("scrollEnd", sweep);

      // Reading progress along the top edge.
      visible("[data-scroll-progress]").forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      });

      // Photo bands open out from an inset window to full bleed as they arrive.
      visible("[data-band]").forEach((band) => {
        const inset = narrow ? "inset(3% 4% 3% 4%)" : "inset(9% 7% 9% 7%)";
        gsap.fromTo(
          band,
          { clipPath: inset },
          { clipPath: CLIP_FULL, ease: "none", scrollTrigger: { trigger: band, start: "top bottom", end: "top 30%", scrub: 0.6 } },
        );
      });

      // Word bands drift on their own, rush with a fast scroll and turn round with its direction.
      visible("[data-marquee]").forEach((band) => {
        const track = band.querySelector<HTMLElement>("[data-marquee-track]");
        if (!track) return;
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: narrow ? 26 : 38, repeat: -1 });
        // Start deep into the repeats so running backwards never reaches the start of the loop.
        loop.totalTime(loop.duration() * 1000);
        ScrollTrigger.create({
          trigger: band,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => void (self.isActive ? loop.resume() : loop.pause()),
          onUpdate: (self) => {
            const dir = self.direction;
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 7);
            gsap.to(loop, {
              timeScale: dir * (1 + boost),
              duration: 0.25,
              overwrite: true,
              onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.4, ease: "power2.out", overwrite: true }),
            });
          },
        });
      });

      if (wide) {
        visible("[data-parallax]").forEach((layer) => {
          gsap.fromTo(
            layer,
            { yPercent: -7 },
            { yPercent: 7, ease: "none", scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: 0.3 } },
          );
        });
        visible("[data-parallax-hero]").forEach((layer) => {
          const hero = layer.parentElement;
          gsap.to(layer, { yPercent: 18, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.3 } });
          // The headline lifts away and fades faster than the photo moves, for depth.
          const content = hero?.querySelectorAll("[data-hero-content], .scroll-cue");
          if (content?.length) {
            gsap.to(content, { y: -90, opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom 15%", scrub: 0.3 } });
          }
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
