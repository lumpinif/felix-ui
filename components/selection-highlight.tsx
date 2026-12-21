"use client";

import { useEffect, useState, type RefObject } from "react";
import { FluidHoverHighlight } from "./fluid-hover-highlight";
import type { ItemRect } from "@/hooks/use-fluid-hover";

// The route or autocomplete owns selection. Measure in scroll-content coordinates
// so scrolling never detaches the highlight from its row.
export function SelectionHighlight({
  container,
  selector,
}: {
  container: RefObject<HTMLElement | null>;
  selector: string;
}) {
  const [rect, setRect] = useState<ItemRect | null>(null);
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    function measure() {
      const row = root?.querySelector<HTMLElement>(selector);
      if (!row?.offsetHeight) {
        setRect(null);
        return;
      }
      let top = 0,
        left = 0;
      for (
        let el: HTMLElement | null = row;
        el && el !== root;
        el = el.offsetParent as HTMLElement | null
      ) {
        top += el.offsetTop;
        left += el.offsetLeft;
      }
      setRect({ top, left, width: row.offsetWidth, height: row.offsetHeight });
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    const observer = new MutationObserver(measure);
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [
        "aria-current",
        "aria-pressed",
        "data-highlighted",
        "data-size", // Sidebar density moves rows inside a fixed-height container.
        "hidden",
      ],
    });
    return () => {
      observer.disconnect();
      resize.disconnect();
    };
  }, [container, selector]);
  return (
    <FluidHoverHighlight
      className="selection-highlight -z-1"
      session={0}
      rect={rect}
      transition={{ type: "tween", duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
