import type { Item } from "@/lib/catalog";
import { SegmentedControl } from "./ui/segmented-control";
import { Switch } from "./ui/switch";
const edge = ["highlight", "plain"];
const size = ["default", "compact"];
const fields: Partial<Record<Item["slug"], Record<string, string[]>>> = {
  "code-block": { lines: ["off", "on"], wrap: ["off", "on"] },
  "account-switcher": { edge, actionDisplay: ["reveal", "always", "hidden"] },
  toolbar: { edge, side: ["top", "bottom"] },
  slider: { edge, tint: ["blue", "green", "violet"], step: ["1", "2", "4"] },
  "copy-button": { edge },
  card: { edge, variant: ["raised", "outline", "filled"], size },
  input: {
    shape: ["pill", "rounded"],
    size,
    state: ["default", "invalid", "disabled"],
  },
  sidebar: {
    layout: ["flat", "floating", "inset"],
    variant: ["neutral", "accent"],
    size,
    labels: ["all", "icons"],
  },
  layout: {
    variant: ["inset", "flat"],
    panes: ["3", "2"],
    sidebar: ["plain", "panel"],
  },
  stepper: { edge, step: ["1", "5", "10"] },
  tabs: {
    edge,
    variant: ["neutral", "subtle", "accent"],
    size,
    labels: ["all", "icons", "selected"],
    icons: ["off", "on"],
  },
  "ratio-bar": {
    data: ["tasks", "storage", "inbox"],
    display: ["legend", "total", "bar"],
    style: ["split", "joined", "rounded"],
    height: ["6", "10", "14"],
  },
  tooltip: { side: ["bottom", "top"], delay: ["400", "200", "0"] },
  switch: { size },
  button: { variant: ["primary", "secondary", "ghost"], size },
};
export function hasSettings(item: Item) {
  return !!fields[item.slug];
}
const title = (s: string) => s[0].toUpperCase() + s.slice(1);
export function Settings({
  item,
  options,
  update,
}: {
  item: Item;
  options: Record<string, string>;
  update: (o: Record<string, string>) => void;
}) {
  return (
    <section className="settings" aria-label="Component settings">
      {Object.entries(fields[item.slug] ?? {}).map(([name, values]) => {
        if (
          (name === "edge" &&
            ["subtle", "outline", "filled"].includes(options.variant)) ||
          (name === "icons" && options.labels && options.labels !== "all")
        )
          return null;
        const current = options[name] ?? values[0];
        const set = (value: string) => update({ ...options, [name]: value });
        if (name === "edge")
          return (
            <Switch
              key={name}
              label="Edge highlight"
              checked={current === "highlight"}
              onToggle={() =>
                set(current === "highlight" ? "plain" : "highlight")
              }
              size="compact"
            />
          );
        const label =
          name === "lines"
            ? "Line numbers"
            : name === "actionDisplay"
              ? "Add button"
              : name === "delay"
                ? "Delay (ms)"
                : name === "height"
                  ? "Height (px)"
                  : title(name);
        return (
          <div
            className="option"
            key={name}
            style={
              name === "sidebar" && options.variant === "flat"
                ? { visibility: "hidden" }
                : undefined
            }
          >
            <span>{label}</span>
            <SegmentedControl
              aria-label={label}
              size="compact"
              value={current}
              items={values.map((value) => ({ value, label: title(value) }))}
              onValueChange={set}
            />
          </div>
        );
      })}
    </section>
  );
}
