import Image from "next/image";
import type { Img } from "@/content/images";

type Props = {
  image: Img;
  /** CSS aspect-ratio for the crop, e.g. "4/5". Defaults to the photo's own ratio. */
  ratio?: string;
  sizes: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  /** Above-the-fold hero image: load eagerly with high priority. */
  priority?: boolean;
  /** Scroll effects handled by the global motion controller. */
  effect?: "clip" | "parallax" | "none";
  zoom?: boolean;
  position?: string;
};

export function Photo({
  image,
  ratio,
  sizes,
  caption,
  className = "",
  imgClassName = "",
  priority = false,
  effect = "none",
  zoom = false,
  position,
}: Props) {
  const aspect = ratio ?? `${image.width}/${image.height}`;
  const frame = (
    <div
      className={`relative overflow-hidden bg-sand-soft ${zoom ? "img-zoom" : ""}`}
      style={{ aspectRatio: aspect }}
      data-clip={effect === "clip" ? "" : undefined}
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
          className={`object-cover ${effect === "parallax" ? "scale-[1.12]" : ""} ${imgClassName}`}
          style={{ objectPosition: position ?? image.position ?? "50% 50%" }}
        />
      </div>
    </div>
  );
  if (!caption) return <div className={className}>{frame}</div>;
  return (
    <figure className={className}>
      {frame}
      <figcaption className="t-caption mt-3">{caption}</figcaption>
    </figure>
  );
}
