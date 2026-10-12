"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img } from "@/content/images";

/** Gallery grid: three columns on desktop, two on mobile; opens a modal lightbox. */
export function Gallery({ items }: { items: Img[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<number | null>(null);

  const open = (i: number) => {
    opener.current = i;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setIndex(null);
      // Return focus to the thumbnail that opened the viewer (touch taps don't focus it).
      const i = opener.current;
      if (i !== null) requestAnimationFrame(() => triggers.current[i]?.focus());
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : items[index];

  // The original's gallery pattern: two stacked photos, one tall photo, two stacked (repeats every five).
  return (
    <>
      <ul className="grid auto-rows-[11rem] grid-cols-2 gap-2.5 sm:auto-rows-[14rem] md:auto-cols-fr md:grid-flow-col md:grid-cols-none md:grid-rows-[repeat(2,16rem)] lg:grid-rows-[repeat(2,18rem)]">
        {items.map((img, i) => (
          <li key={img.src} className={i % 5 === 2 ? "row-span-2" : ""} data-reveal="fade" data-delay={(i % 5) * 0.08}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              className="group relative block h-full w-full overflow-hidden bg-mist"
              aria-label={`Open photo: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-105"
                style={{ objectPosition: img.position }}
              />
              <span aria-hidden className="absolute inset-0 bg-deep/0 transition-colors duration-300 group-hover:bg-deep/20" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="on-dark flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 md:px-6">
              <p className="text-sm text-white/70" aria-live="polite">
                {index! + 1} / {items.length}
              </p>
              <button type="button" onClick={close} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Close photo viewer">
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <figure className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col px-4 pb-6 md:px-20">
              <div className="relative min-h-0 flex-1">
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 text-center text-sm text-white/80">{current.alt}</figcaption>
            </figure>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 hover:bg-white/10 md:left-6">
              <ChevronLeft className="size-6" strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 hover:bg-white/10 md:right-6">
              <ChevronRight className="size-6" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
