"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { booking, primaryNav, secondaryNav, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Scroll state: solid surface after leaving the top; hide while scrolling down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4 || y < 480) setHidden(false);
      last = y;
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

  // Close the menu when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Menu: lock scroll, trap focus, close on Escape, restore focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const surface = open
    ? "bg-ocean-deep text-ivory"
    : scrolled
      ? "bg-paper/95 text-ink shadow-[0_1px_0_var(--color-line)]"
      : "bg-transparent text-ink";

  return (
    <header
      // Only apply a translate while hidden: any transform turns the header into the containing
      // block for the fixed mobile-menu panel, which would collapse it.
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color,box-shadow] duration-500 ease-[var(--ease-out-soft)] ${surface} ${
        hidden && !open ? "-translate-y-full" : ""
      }`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo tone={open ? "light" : "ink"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-ocean aria-[current=page]:text-ocean"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-out-soft)] ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-ocean aria-[current=page]:text-ocean"
              >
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
            className={`hidden min-h-11 items-center rounded-[var(--radius-md)] px-5 text-[0.9375rem] font-semibold transition-colors sm:inline-flex ${
              open ? "bg-lagoon text-ocean-deep hover:bg-lagoon-soft" : "bg-ocean text-ivory hover:bg-ocean-deep"
            }`}
          >
            Book your stay
            <span className="sr-only"> (opens the booking site in a new tab)</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="relative inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] bg-current transition-all duration-300 ${
                  open ? "w-6 -translate-y-[5.5px] -rotate-45" : "w-4"
                }`}
              />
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
            className={`menu-panel on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-ocean-deep text-ivory lg:hidden ${open ? "is-open" : ""}`}
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
              <ul className="border-t border-line-dark">
                {[{ label: "Home", href: "/" }, ...primaryNav].map((item, i) => (
                  <li key={item.href} className="menu-item border-b border-line-dark" style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-14 items-center justify-between py-3 font-serif text-[1.875rem] font-[380] leading-none aria-[current=page]:text-lagoon"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 grid grid-cols-2 gap-x-6">
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-11 items-center text-[0.9375rem] text-ivory/80 aria-[current=page]:text-lagoon"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <a
                  href={booking.home}
                  target="_blank"
                  rel="noopener"
                  className="flex min-h-12 w-full items-center justify-center rounded-[var(--radius-md)] bg-lagoon px-6 font-semibold text-ocean-deep"
                >
                  Book your stay<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-5 text-sm text-ivory/70">
                  Questions first?{" "}
                  <a href={site.whatsappHref} target="_blank" rel="noopener" className="link-underline text-ivory">
                    WhatsApp {site.phoneDisplay}
                  </a>
                </p>
              </div>
            </nav>
          </div>
    </header>
  );
}
