/**
 * Pixel layout math for {@link Layout}, kept free of the DOM so it can be
 * tested on its own. Fixed panes have a width in pixels; the one growing pane
 * takes whatever the container has left.
 */

export interface PaneLimits {
  id: string;
  grow?: boolean | undefined;
  min?: number | undefined;
  max?: number | undefined;
  /** Percentage defaults follow the container until manual resizing. */
  initial?: number | `${number}%` | undefined;
}

/** Pixel width per fixed pane id. The growing pane never has an entry. */
export type Widths = Readonly<Record<string, number>>;

const FALLBACK_WIDTH = 240;

function limits(pane: PaneLimits): { min: number; max: number } {
  const min = Math.max(0, pane.min ?? 0);
  return { min, max: Math.max(min, pane.max ?? Number.POSITIVE_INFINITY) };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Widths from a saved layout. Anything missing, corrupt or out of range falls
 * back to the pane's initial width or is clamped into its limits, so a bad
 * entry can never hide or collapse a pane.
 */
export function initialWidths(
  panes: readonly PaneLimits[],
  saved?: Record<string, unknown>,
  container = 0,
): Widths {
  const widths: Record<string, number> = {};
  for (const pane of panes) {
    if (pane.grow) continue;
    const { min, max } = limits(pane);
    const stored = saved?.[pane.id];
    const initial =
      typeof pane.initial === "string"
        ? (parseFloat(pane.initial) * container) / 100
        : pane.initial;
    const wanted =
      typeof stored === "number" && Number.isFinite(stored)
        ? stored
        : (initial ?? FALLBACK_WIDTH);
    widths[pane.id] = Math.round(clamp(wanted, min, max));
  }
  return widths;
}

/**
 * Widths that fit a container: when the growing pane would fall below its
 * minimum, fixed panes give up width, nearest to the growing pane first, but
 * never below their own minimum. The requested widths are left untouched, so
 * a wider window brings them back.
 */
export function fitWidths(
  panes: readonly PaneLimits[],
  widths: Widths,
  container: number,
): Widths {
  const grow = panes.find((p) => p.grow);
  if (!grow || !(container > 0)) return widths;
  const fixed = panes.filter((p) => !p.grow);
  let excess =
    fixed.reduce((n, p) => n + (widths[p.id] ?? 0), 0) +
    limits(grow).min -
    container;
  if (excess <= 0) return widths;
  const fitted: Record<string, number> = { ...widths };
  const growIndex = panes.indexOf(grow);
  const nearestFirst = [...fixed].sort(
    (a, b) =>
      Math.abs(panes.indexOf(a) - growIndex) -
      Math.abs(panes.indexOf(b) - growIndex),
  );
  for (const pane of nearestFirst) {
    const width = fitted[pane.id] ?? 0;
    const give = Math.min(excess, width - limits(pane).min);
    if (give <= 0) continue;
    fitted[pane.id] = width - give;
    excess -= give;
    if (excess <= 0) break;
  }
  return fitted;
}

/**
 * Moves the divider after pane `index` by `delta` pixels. Only the two panes
 * next to the divider change; the move stops at the first limit either of
 * them reaches and never spills into another pane. `growWidth` is the growing
 * pane's current width, which bounds how far a neighbour may take from it.
 */
export function moveDivider(
  panes: readonly PaneLimits[],
  widths: Widths,
  index: number,
  delta: number,
  growWidth: number,
): Widths {
  const before = panes[index];
  const after = panes[index + 1];
  if (!before || !after || delta === 0) return widths;

  // How far the divider may travel left (negative) and right (positive).
  let low = Number.NEGATIVE_INFINITY;
  let high = Number.POSITIVE_INFINITY;
  for (const [pane, sign] of [
    [before, 1],
    [after, -1],
  ] as const) {
    const { min, max } = limits(pane);
    const width = pane.grow ? growWidth : (widths[pane.id] ?? 0);
    // The pane's width becomes `width + sign * d`; keep it within [min, max].
    const a = (min - width) * sign;
    const b = (max - width) * sign;
    low = Math.max(low, Math.min(a, b));
    high = Math.min(high, Math.max(a, b));
  }
  const d = Math.round(clamp(delta, Math.min(0, low), Math.max(0, high)));
  if (d === 0) return widths;

  const next: Record<string, number> = { ...widths };
  if (!before.grow) next[before.id] = (widths[before.id] ?? 0) + d;
  if (!after.grow) next[after.id] = (widths[after.id] ?? 0) - d;
  return next;
}
