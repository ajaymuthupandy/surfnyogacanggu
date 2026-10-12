import type { CSSProperties } from "react";
import Image from "next/image";
import type { Img } from "@/content/images";

/** A crop ratio such as "4/5", or one per breakpoint (md ≥ 768px, lg ≥ 1024px). "auto" lets the frame take its height from the layout. */
export type Ratio = string | { base: string; md?: string; lg?: string };

type Props = {
  image: Img;
  /** Crop ratio. Defaults to the photo's own ratio. */
  ratio?: Ratio;
  sizes: string;
  caption?: string;
  className?: string;
  /** Classes for the crop frame itself, e.g. a fixed height where the ratio is "auto". */
  frameClassName?: string;
  imgClassName?: string;
  /** Above-the-fold hero image: load eagerly with high priority. */
  priority?: boolean;
  /** Scroll effects handled by the global motion controller. */
  effect?: "parallax" | "none";
  zoom?: boolean;
  position?: string;
};

export function Photo({
  image,
  ratio,
  sizes,
  caption,
  className = "",
  frameClassName = "",
  imgClassName = "",
  priority = false,
  effect = "none",
  zoom = false,
  position,
}: Props) {
  const r = typeof ratio === "object" ? ratio : { base: ratio ?? `${image.width}/${image.height}` };
  // All three are always set so a frame never inherits another frame's ratio.
  const vars = { "--ar": r.base, "--ar-md": r.md ?? r.base, "--ar-lg": r.lg ?? r.md ?? r.base } as CSSProperties;
  const frame = (
    <div
      className={`photo-frame relative overflow-hidden bg-mist ${frameClassName}`}
      style={vars}
    >
      <div className="absolute inset-0" data-parallax={effect === "parallax" ? "" : undefined}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={`object-cover ${effect === "parallax" ? "scale-[1.16]" : ""} ${zoom ? "transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-105" : ""} ${imgClassName}`}
          style={{ objectPosition: position ?? image.position ?? "50% 50%" }}
        />
      </div>
    </div>
  );
  if (!caption) return <div className={className}>{frame}</div>;
  return (
    <figure className={className}>
      {frame}
      <figcaption className="mt-3 text-sm italic text-muted">{caption}</figcaption>
    </figure>
  );
}
