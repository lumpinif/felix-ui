import { useMemo } from "react";
import type { UseFluidHoverReturn } from "./use-fluid-hover";

// A new callback ref unregisters the row and invalidates all measurements.
// Keep the refs stable while the highlight moves or selection changes.
export function useHoverRefs(
  register: UseFluidHoverReturn["registerItem"],
  count: number,
) {
  return useMemo(
    () =>
      Array.from(
        { length: count },
        (_, i) => (element: HTMLElement | null) => register(i, element),
      ),
    [register, count],
  );
}
