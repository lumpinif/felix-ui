"use client";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { focusBoundary } from "@/lib/focus-boundary";
import { useHoverRefs } from "@/hooks/use-hover-refs";
import { ExpandingLabel } from "./expanding-label";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { useRef, useLayoutEffect, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { useFluidHover } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";
import { Tooltip, TooltipGroup } from "./tooltip";

interface Category {
  label: string;
  icon: LucideIcon;
  color: string;
  count: number;
  suffix?: string;
  darkInk?: boolean;
  more?: string;
}
interface Props {
  "aria-label": string;
  items: Category[];
  value: string;
  onValueChange: (label: string) => void;
}
export function CategoryChips({
  items,
  value,
  onValueChange,
  ...props
}: Props) {
  const row = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const hover = useFluidHover(group, { axis: "x", gapClick: false });
  const refs = useHoverRefs(hover.registerItem, items.length);
  useLayoutEffect(() => {
    const el = row.current!,
      strip = group.current!;
    function measure() {
      el.toggleAttribute("data-left", el.scrollLeft > 0.5);
      el.toggleAttribute(
        "data-right",
        el.scrollLeft + el.clientWidth < el.scrollWidth - 0.5,
      );
    }
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const from = el.scrollLeft;
      el.scrollLeft += e.deltaY;
      if (from !== el.scrollLeft) e.preventDefault();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(strip);
    el.addEventListener("scroll", measure, { passive: true });
    el.addEventListener("wheel", wheel, { passive: false });
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
      el.removeEventListener("wheel", wheel);
    };
  }, []);
  // A new selection can expand beyond the clip without a transition in reduced motion.
  useLayoutEffect(() => {
    const selected = group.current?.querySelector<HTMLButtonElement>(
      "button[aria-pressed=true]",
    );
    if (selected && selected.matches(":focus")) reveal(selected);
  }, [value]);
  function reveal(button: HTMLButtonElement) {
    button.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  return (
    <div ref={row} className="chip-scroll" tabIndex={-1}>
      <TooltipGroup>
        <ToggleGroup
          ref={group}
          value={[value]}
          onValueChange={([next]) => {
            if (next !== undefined) onValueChange(next);
          }}
          data-slot="category-chips"
          className="chips"
          {...props}
          {...hover.handlers}
          onKeyDown={focusBoundary}
        >
          <FluidHoverHighlight hover={hover} className="rounded-full" />
          {items.map(
            ({ label, icon: Icon, count, suffix, color, darkInk, more }, i) => {
              const selected = value === label;
              return (
                <Tooltip
                  key={label}
                  label={more ? label + " · " + more : label}
                  skip={more ? undefined : "[aria-pressed=true]"}
                >
                  <Toggle
                    ref={refs[i]}
                    type="button"
                    value={label}
                    aria-label={[label, String(count) + (suffix ?? ""), more]
                      .filter(Boolean)
                      .join(", ")}

                    data-dark-ink={darkInk || undefined}
                    style={{ "--chip": color } as CSSProperties}
                    onFocus={(e) => {
                      reveal(e.currentTarget);
                    }}
                    onTransitionEnd={(e) => {
                      if (
                        selected &&
                        e.propertyName === "grid-template-columns" &&
                        e.currentTarget.matches(":focus")
                      )
                        reveal(e.currentTarget);
                    }}
                  >
                    <Icon size={13} aria-hidden />
                    <ExpandingLabel visible={selected}>{label}</ExpandingLabel>
                    <span className="chip-count">
                      <AnimatedNumber value={count} suffix={suffix} />
                    </span>
                    {more && <span className="chip-more" />}
                  </Toggle>
                </Tooltip>
              );
            },
          )}
        </ToggleGroup>
      </TooltipGroup>
    </div>
  );
}
