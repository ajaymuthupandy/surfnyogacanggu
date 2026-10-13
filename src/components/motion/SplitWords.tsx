import { Children, Fragment, isValidElement, type CSSProperties, type ReactNode } from "react";

/**
 * Wraps each word of a title in a clipping mask so the words can rise into view one after
 * another ([data-split] on the heading, played by the motion controller or, in the hero, by CSS).
 * Rendered on the server, so markup is identical before and after hydration. Screen readers get
 * the plain sentence; the split copy is hidden from them. Non-text children (<br />) pass through.
 */
export function SplitWords({ children }: { children: ReactNode }) {
  let i = 0;
  const split = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child !== "string" && typeof child !== "number") return child;
      return String(child)
        .split(/(\s+)/)
        .map((part, k) => {
          if (!part) return null;
          if (/^\s+$/.test(part)) return <Fragment key={k}> </Fragment>;
          return (
            <span key={k} className="word">
              <span className="word-inner" style={{ "--i": i++ } as CSSProperties}>
                {part}
              </span>
            </span>
          );
        });
    });
  return (
    <>
      <span className="sr-only">{textOf(children)}</span>
      <span aria-hidden>{split(children)}</span>
    </>
  );
}

function textOf(node: ReactNode): string {
  let out = "";
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") out += child;
    else if (isValidElement<{ children?: ReactNode }>(child)) out += child.type === "br" ? " " : textOf(child.props.children);
  });
  return out.replace(/\s+/g, " ").trim();
}
