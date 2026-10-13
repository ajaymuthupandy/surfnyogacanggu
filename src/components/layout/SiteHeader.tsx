"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SocialIcons } from "@/components/brand/SocialIcons";
import { booking, primaryNav, secondaryNav, site } from "@/content/site";

/**
 * As on the original: transparent over the photo hero with a slim social bar on top, then a
 * sticky white bar once the page scrolls. Every page opens on a dark photo hero, so white
 * text at the top is always readable.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    // Below the hero, the bar tucks away while reading down and returns on any scroll up.
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 8) {
        setTucked(y > lastY && y > 480);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMoreOpen(false);
  }

  // "More Info" dropdown: close on Escape or when focus/click leaves it.
  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        moreRef.current?.querySelector("button")?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [moreOpen]);

  // Mobile menu: lock scroll, trap focus, close on Escape, restore focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    requestAnimationFrame(() => focusables()[0]?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = [toggle, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const solid = scrolled || open;
  const hide = tucked && !open && !moreOpen;
  const moreActive = secondaryNav.some((i) => isActive(i.href));
  const link = `relative inline-flex min-h-12 items-center px-2 text-[0.9375rem] font-medium tracking-[0.01em] transition-colors xl:px-3.5 xl:text-[1rem] ${
    solid ? "text-heading hover:text-deep aria-[current=page]:text-deep" : "text-white/90 hover:text-white aria-[current=page]:text-white aria-[current=page]:font-semibold"
  }`;

  return (
    <header
      onFocusCapture={() => setTucked(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,translate] duration-500 ease-[var(--ease-out-soft)] ${
        solid ? "bg-white shadow-[0_2px_14px_rgb(0_0_0/0.08)]" : "bg-transparent"
      } ${hide ? "-translate-y-full shadow-none" : ""}`}
    >
      {/* Social bar: only at the top of the page on large screens */}
      <div className={`hidden border-b border-white/40 lg:block ${solid ? "lg:hidden" : ""}`}>
        <div className="container-x flex h-10 items-center justify-end gap-6">
          <a href={site.whatsappHref} target="_blank" rel="noopener" className="text-[0.875rem] font-medium tracking-[0.01em] text-white/90 transition-colors hover:text-white">
            WhatsApp {site.phoneDisplay}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <SocialIcons circle="size-6 bg-white text-deep hover:bg-lagoon" className="[&_a]:size-6 [&_a]:text-[0.8rem]" />
        </div>
      </div>

      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            <li>
              <Link href="/" aria-current={isActive("/") ? "page" : undefined} className={link}>
                Home
              </Link>
            </li>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li ref={moreRef} className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-controls="more-menu"
                onClick={() => setMoreOpen((v) => !v)}
                className={`${link} gap-1 ${moreActive ? (solid ? "text-deep" : "font-semibold text-white") : ""}`}
              >
                More Info
                <ChevronDown aria-hidden className={`size-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} strokeWidth={2} />
              </button>
              <ul
                id="more-menu"
                hidden={!moreOpen}
                className="absolute left-0 top-full w-64 border-t-2 border-lagoon bg-white py-2 shadow-[0_8px_24px_rgb(0_0_0/0.12)]"
              >
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex min-h-12 items-center px-6 text-[0.9375rem] text-heading hover:bg-mist hover:text-deep aria-[current=page]:text-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href="/contact" aria-current={isActive("/contact") ? "page" : undefined} className={link}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={booking.home}
            target="_blank"
            rel="noopener"
            className="hidden min-h-11 items-center bg-lagoon px-6 text-[0.75rem] font-semibold lg:min-h-12 lg:px-7 lg:text-[0.8125rem] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-deep hover:text-white sm:inline-flex"
          >
            Book now
            <span className="sr-only"> (opens the booking site in a new tab)</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`relative inline-flex size-11 items-center justify-center lg:hidden ${solid ? "text-heading" : "text-white"}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-4 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={`menu-panel fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto border-t border-line bg-white lg:hidden ${open ? "is-open" : ""}`}
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-2">
          <ul>
            {[{ label: "Home", href: "/" }, ...primaryNav].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-14 items-center text-[1.125rem] font-medium text-heading aria-[current=page]:text-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-line py-3">
              <p className="t-label py-2 text-muted">More info</p>
              <ul>
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex min-h-12 items-center pl-4 text-[1rem] text-heading aria-[current=page]:text-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="border-b border-line">
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className="flex min-h-14 items-center text-[1.125rem] font-medium text-heading aria-[current=page]:text-deep"
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-auto pt-10">
            <a
              href={booking.home}
              target="_blank"
              rel="noopener"
              className="flex min-h-12 w-full items-center justify-center bg-lagoon px-6 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              Book now<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-5 text-center text-sm">
              <a href={site.whatsappHref} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-deep underline underline-offset-4">
                WhatsApp {site.phoneDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
