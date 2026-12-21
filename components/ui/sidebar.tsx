"use client";
import { useHoverRefs } from "@/hooks/use-hover-refs";
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { useFluidHover } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";

import { SelectionHighlight } from "../selection-highlight";
import "./sidebar.css";

export function sidebarLabelFits(trigger: HTMLElement) {
  const label = trigger.querySelector<HTMLElement>("[data-sidebar-label]");
  return (
    !!label && label.clientWidth > 0 && label.scrollWidth <= label.clientWidth
  );
}

export function Sidebar({
  children,
  variant = "neutral",
  size = "default",
  collapsible = false,
  ...props
}: ComponentPropsWithoutRef<"nav"> & {
  variant?: "accent" | "neutral";
  size?: "default" | "compact";
  collapsible?: boolean;
}) {
  const nav = useRef<HTMLElement>(null);
  return (
    <nav
      {...props}
      data-slot="sidebar"
      data-variant={variant}
      data-size={size}
      data-collapsible={collapsible || undefined}
      ref={nav}
    >
      <SelectionHighlight
        container={nav}
        selector='[data-sidebar-group] > :is([aria-current="page"],[aria-pressed="true"])'
      />
      {children}
    </nav>
  );
}

export function SidebarGroup({
  children,
  count,
}: {
  count: number;
  children: (refs: ReturnType<typeof useHoverRefs>) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hover = useFluidHover(ref, {
    axis: "y",
    nearest: true,
    gapClick: { maxDistance: 1 },
    followScroll: true,
  });
  const refs = useHoverRefs(hover.registerItem, count);
  return (
    <div
      data-sidebar-group=""
      className="relative isolate flex flex-col gap-px"
      ref={ref}
      {...hover.handlers}
    >
      <FluidHoverHighlight
        hover={hover}
        className="rounded-lg -z-1"
        transition={{ type: "tween", duration: 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      {children(refs)}
    </div>
  );
}
