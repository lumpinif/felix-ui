export const showcase = [
  {
    slug: "account-switcher",
    name: "Account switcher",
    group: "Compositions",
    description: "Switch inboxes without losing sight of unread counts.",
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    group: "Primitives",
    description: "Group text formatting controls in a compact capsule.",
  },
  {
    slug: "ratio-bar",
    name: "Ratio bar",
    group: "Primitives",
    description: "Show how values add up to a whole.",
  },
  {
    slug: "switch",
    name: "Switch",
    group: "Primitives",
    description: "Turn a setting on or off immediately.",
  },
  {
    slug: "swatches",
    name: "Color swatches",
    group: "Compositions",
    description: "Choose an accent color from a small palette.",
  },
  {
    slug: "stepper",
    name: "Stepper",
    group: "Compositions",
    description: "Adjust a quantity one step at a time.",
  },
  {
    slug: "category",
    name: "Category chips",
    group: "Compositions",
    description: "Filter messages by category and see each unread count.",
  },
  {
    slug: "slider",
    name: "Slider",
    group: "Compositions",
    description: "Adjust the volume by dragging or using the arrow keys.",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    group: "Primitives",
    description: "Mark individual tasks as complete.",
  },
  {
    slug: "tabs",
    name: "Segmented control",
    group: "Primitives",
    description: "Switch between time ranges for the same data.",
  },
  {
    slug: "button",
    name: "Button",
    group: "Primitives",
    description: "Save an item to your collection or remove it.",
  },
  {
    slug: "copy-button",
    name: "Copy button",
    group: "Compositions",
    description:
      "Copy a color value and confirm when it reaches the clipboard.",
  },
] as const;
const entries = [
  ...showcase,
  {
    slug: "code-block",
    name: "Code block",
    group: "Primitives",
    description:
      "Display syntax-highlighted code with a copy button and optional line numbers.",
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    group: "Primitives",
    description:
      "Switch folders or drag the sidebar edge to resize it. Drag all the way left to show only icons.",
  },
  {
    slug: "card",
    name: "Card",
    group: "Primitives",
    description:
      "Group a title, supporting details, and actions in one container.",
  },
  {
    slug: "layout",
    name: "Layout",
    group: "Compositions",
    description:
      "Switch between flat and inset panes. Drag a divider or focus it and use the arrow keys.",
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "Primitives",
    description: "Show a short hint on hover or keyboard focus.",
  },
  {
    slug: "input",
    name: "Input",
    group: "Primitives",
    description: "Enter and edit a single line of text.",
  },
] as const;
export type Item = (typeof entries)[number];
export const groups = ["Primitives", "Compositions"] as const;
export const catalog = groups.flatMap((group) => {
  const items = entries.filter((item) => item.group === group);
  return group === "Primitives"
    ? items.sort((a, b) => a.name.localeCompare(b.name, "en"))
    : items;
});
