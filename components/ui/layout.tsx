"use client";

import { Separator } from "@base-ui/react/separator";
import "./layout.css";
import { cn } from "@/lib/utils";
import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useId,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  fitWidths,
  initialWidths,
  moveDivider,
  type Widths,
  type PaneLimits,
} from "./split-layout";

export interface SplitPane extends PaneLimits {
  /** Use a contrasting navigation background in flat mode. */
  sidebar?: boolean;
  /** Accessible name of the region, for example "Mailboxes". */
  label: string;
  content: ReactNode;
  /** Stays on the window's background in the `inset` variant, as a sidebar does, instead of becoming a card. */
  plain?: boolean;
  className?: string;
}

/**
 * `flat`: columns edge to edge, split by hairlines. `inset`: every pane but the plain ones is a rounded
 * card on the grouped window background, a small gap apart. Pane borders stay where they are, so
 * switching moves no divider and no saved width.
 */
export type SplitVariant = "flat" | "inset";

export interface LayoutProps {
  panes: readonly SplitPane[];
  /** Saved layout (pixel width per fixed pane id), as reported by `onLayoutChange`. */
  layout?: Record<string, unknown> | undefined;
  /** Called after a drag or key move ends, with the widths to persist. */
  onLayoutChange?: (layout: Record<string, number>) => void;
  variant?: SplitVariant;
  className?: string;
}

/** Arrow keys move a divider this far; with Shift, four times as far. */
const KEY_STEP = 8;

/**
 * Side-by-side columns with draggable borders, as in a macOS split view.
 * Fixed panes keep their pixel width when the window resizes and the one
 * growing pane takes the difference. Dragging a divider changes only the two
 * panes next to it and stops at either pane's limit. Dividers are hairlines
 * with an 8px hit area (24px for touch) and move with the arrow keys.
 */
export function Layout({
  panes,
  layout,
  onLayoutChange,
  variant = "flat",
  className,
}: LayoutProps) {
  // Saved widths are read once, when the view mounts.
  const prefix = useId();
  const [requested, setRequested] = useState(layout);
  const [container, setContainer] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    setContainer(el.clientWidth);
    const observer = new ResizeObserver(
      ([entry]) => entry && setContainer(entry.contentRect.width),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const widths = fitWidths(
    panes,
    initialWidths(panes, requested, container),
    container,
  );

  const growWidth = useCallback((): number => {
    const grow = panes.find((p) => p.grow);
    const el =
      grow &&
      root.current?.querySelector<HTMLElement>(
        `:scope > [data-pane="${CSS.escape(grow.id)}"]`,
      );
    return el ? el.getBoundingClientRect().width : 0;
  }, [panes]);

  const commit = (next: Widths) => {
    setRequested(next);
    onLayoutChange?.({ ...next });
  };

  return (
    <div
      ref={root}
      data-split={variant}
      className={cn(
        "flex h-full w-full min-w-0 overflow-hidden",

        className,
      )}
    >
      {panes.map((pane, i) => (
        <Pane
          key={pane.id}
          prefix={prefix}
          pane={pane}
          width={pane.grow ? undefined : widths[pane.id]}
          divider={
            i > 0 ? (
              <Divider
                prefix={prefix}
                index={i - 1}
                panes={panes}
                widths={widths}
                growWidth={growWidth}
                onMove={setRequested}
                onCommit={commit}
              />
            ) : null
          }
          first={i === 0}
          last={i === panes.length - 1}
          inset={variant === "inset"}
        />
      ))}
    </div>
  );
}

function Pane({
  prefix,
  pane,
  width,
  divider,
  first,
  last,
  inset,
}: {
  prefix: string;
  pane: SplitPane;
  width: number | undefined;
  divider: ReactNode;
  first: boolean;
  last: boolean;
  inset: boolean;
}) {
  const card = inset && !pane.plain;
  return (
    <>
      {divider}
      <section
        id={`${prefix}-pane-${pane.id}`}
        data-pane={pane.id}
        data-sidebar={pane.sidebar || undefined}
        aria-label={pane.label}
        style={
          pane.grow ? { minWidth: pane.min ?? 0 } : { width, flexBasis: width }
        }
        className={cn(
          // The card's gap is padding inside the pane's own width: dividers and widths are the same in both variants.
          "flex min-w-0 flex-col overflow-hidden",
          pane.grow ? "flex-1" : "shrink-0 grow-0",
          !last && !inset && "border-r-[0.5px] border-[var(--pane-separator)]",
          card && "py-(--pane-gap)",
          card && (first ? "pl-(--pane-gap)" : "pl-[calc(var(--pane-gap)/2)]"),
          card && (last ? "pr-(--pane-gap)" : "pr-[calc(var(--pane-gap)/2)]"),
        )}
      >
        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col overflow-hidden",
            card && "inset-panel",
            pane.className,
          )}
        >
          {pane.content}
        </div>
      </section>
    </>
  );
}

function Divider({
  prefix,
  index,
  panes,
  widths,
  growWidth,
  onMove,
  onCommit,
}: {
  prefix: string;
  index: number;
  panes: readonly SplitPane[];
  widths: Widths;
  growWidth: () => number;
  onMove: (widths: Widths) => void;
  onCommit: (widths: Widths) => void;
}) {
  const drag = useRef<{
    x: number;
    widths: Widths;
    grow: number;
    last: Widths;
  } | null>(null);
  const before = panes[index];
  const after = panes[index + 1];
  // The divider reports the size of the fixed pane it controls.
  const controlled = before && !before.grow ? before : after;
  const value = controlled ? widths[controlled.id] : undefined;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      x: event.clientX,
      widths,
      grow: growWidth(),
      last: widths,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    d.last = moveDivider(panes, d.widths, index, event.clientX - d.x, d.grow);
    onMove(d.last);
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (d.last !== d.widths) onCommit(d.last);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? KEY_STEP * 4 : KEY_STEP;
    const big = Number.MAX_SAFE_INTEGER / 4;
    const delta = { ArrowLeft: -step, ArrowRight: step, Home: -big, End: big }[
      event.key
    ];
    if (delta === undefined) return;
    event.preventDefault();
    const next = moveDivider(panes, widths, index, delta, growWidth());
    if (next !== widths) onCommit(next);
  };

  return (
    // A focusable separator is the ARIA window splitter pattern.
    // biome-ignore lint/a11y/useSemanticElements: <hr> cannot take focus or pointer input.
    <Separator
      tabIndex={0}
      orientation="vertical"
      aria-controls={controlled ? `${prefix}-pane-${controlled.id}` : undefined}
      aria-valuenow={value}
      aria-valuemin={controlled?.min}
      aria-valuemax={controlled?.max}
      aria-label={controlled ? `Resize ${controlled.label}` : undefined}
      data-split-divider=""
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
      className="relative z-10 w-0 shrink-0 cursor-col-resize touch-none outline-none after:absolute after:inset-y-0 after:-left-1 after:w-2 pointer-coarse:after:-left-3 pointer-coarse:after:w-6 focus-visible:after:-left-px focus-visible:after:w-0.5 focus-visible:after:bg-primary"
    />
  );
}
