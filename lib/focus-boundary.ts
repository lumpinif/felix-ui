import type { KeyboardEvent } from "react";

// Toolbar and ToggleGroup handle arrows but leave Home and End to the page.
export function focusBoundary(event: KeyboardEvent<HTMLElement>) {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    (event.key !== "Home" && event.key !== "End")
  )
    return;
  const items = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>(
      ':is(button, [data-toolbar-item]):not(:disabled, [aria-disabled="true"])',
    ),
  ).filter(
    (item) =>
      item.closest('[data-slot="toolbar"], [data-slot="category-chips"]') ===
      event.currentTarget,
  );
  if (!items.includes(event.target as HTMLElement)) return;
  event.preventDefault();
  items.at(event.key === "Home" ? 0 : -1)?.focus();
}
