import type { Item } from "@/lib/catalog";
import { directUsage } from "@/lib/usage";

type Row = [prop: string, type: string, initial?: string];
type Doc = [component: string, file: string, hint: string, rows: Row[]];
const size: Row = ["size", "default | compact", "default"];
const disabled: Row = ["disabled", "boolean", "false"];
const label: Row = ["aria-label", "string", "Required"];
const choice: Row[] = [
  ["items", "ChoiceItem[]", "Required"],
  ["value", "string"],
  ["defaultValue", "string"],
  ["onValueChange", "(value, details) => void"],
  disabled,
];
const docs: Record<Item["slug"], Doc> = {
  toolbar: [
    "Toolbar",
    "toolbar",
    "Give the toolbar a name. Use the arrow keys to move between controls and Space to toggle the focused control.",
    [
      ["aria-label", "string"],
      ["orientation", "horizontal | vertical", "horizontal"],
      ["variant", "outline | ghost", "outline"],
      size,
      ["tooltipSide", "top | bottom", "top"],
    ],
  ],
  "ratio-bar": [
    "RatioBar",
    "ratio-bar",
    "Give each segment a unique label, a numeric value and a color. The bar skips zero, negative and nonfinite values.",
    [
      ["segments", "readonly RatioSegment[]", "Required"],
      ["gap", "number (px)", "2"],
      ["thickness", "number (px)", "6"],
      ["rounded", "boolean", "false"],
      ["renderSegment", "(segment, bar) => ReactNode"],
    ],
  ],
  switch: [
    "Switch",
    "switch",
    "Update checked in onToggle. Clicking the label and dragging the thumb both call the same handler.",
    [
      ["label", "string", "Required"],
      ["checked", "boolean", "Required"],
      ["onToggle", "() => void", "Required"],
      size,
      disabled,
    ],
  ],
  checkbox: [
    "Checkbox",
    "checkbox",
    "Wrap the checkbox and its text in a label. Use indeterminate when only some items in a group are selected.",
    [
      ["checked", "boolean"],
      ["defaultChecked", "boolean", "false"],
      ["indeterminate", "boolean", "false"],
      ["onCheckedChange", "(checked: boolean) => void"],
      size,
      disabled,
    ],
  ],
  tabs: [
    "SegmentedControl",
    "segmented-control",
    "Pass a label and value for each option. Include an icon for every item if you hide the labels.",
    [
      label,
      ["items", "readonly Segment[]", "Required"],
      ["value", "string", "Required"],
      ["onValueChange", "(value: string) => void", "Required"],
      ["variant", "neutral | subtle | accent", "neutral"],
      ["labels", "all | icons | selected", "all"],
      size,
    ],
  ],
  button: [
    "Button",
    "button",
    "Use a short action label. Give icon-only buttons an accessible name with aria-label.",
    [
      [
        "variant",
        "primary | secondary | tertiary | ghost | destructive",
        "primary",
      ],
      ["size", "default | compact | icon | icon-compact", "default"],
      ["loading", "boolean", "false"],
      disabled,
      ["onClick", "MouseEventHandler"],
    ],
  ],
  sidebar: [
    "Sidebar",
    "sidebar",
    "Group related destinations with SidebarGroup. Set aria-current on the active link and keep its name available in icon mode.",
    [
      ["variant", "neutral | accent", "neutral"],
      size,
      ["collapsible", "boolean", "false"],
      ["children", "ReactNode"],
    ],
  ],
  card: [
    "Card",
    "card",
    "Use CardHeader for the title and description. Edge highlights apply only to raised cards.",
    [
      ["variant", "raised | outline | filled", "raised"],
      ["edge", "highlight | plain", "highlight"],
      size,
      ["children", "ReactNode"],
    ],
  ],
  input: [
    "Input",
    "input",
    "Connect the label with htmlFor and id. For invalid values, use aria-describedby to point to the error message.",
    [
      ["shape", "pill | rounded | sharp", "pill"],
      size,
      ["type", "HTML input type", "text"],
      ["aria-invalid", 'boolean | "true" | "false" | "grammar" | "spelling"'],
      disabled,
    ],
  ],
  tooltip: [
    "Tooltip",
    "tooltip",
    "Wrap triggers in TooltipGroup. Give each trigger its own accessible name. Move between adjacent controls to see the hint follow the pointer. Press Escape to dismiss it.",
    [
      ["label", "string", "Required"],
      ["children", "ReactElement", "Required"],
      ["side", "top | bottom", "Group or bottom"],
      ["shortcut", "string"],
      ["skip", "string | (trigger) => boolean"],
    ],
  ],
  "code-block": [
    "CodeBlock",
    "code-block",
    "Pass the original string as code. Copy preserves whitespace and omits line numbers.",
    [
      ["code", "string", "Required"],
      ["language", "tsx | bash | css | text", "tsx"],
      ["title", "ReactNode", "Language"],
      ["lineNumbers", "boolean", "false"],
      ["wrap", "boolean", "false"],
      ["maxHeight", "number (px)", "480"],
      ["hideHeader", "boolean", "false"],
    ],
  ],
  "account-switcher": [
    "Choice",
    "choice",
    "Use a stable account ID as the value. Keep the add button outside the radio group so it cannot select an account.",
    choice,
  ],
  swatches: [
    "Choice",
    "choice",
    "Name each color and mark the selection with a check so people can identify it without relying on color.",
    choice,
  ],
  category: [
    "CategoryChips",
    "category-chips",
    "Use each category label as its value. Arrow keys move focus. Press Space or Enter to apply the filter.",
    [
      label,
      ["items", "Category[]", "Required"],
      ["value", "string", "Required"],
      ["onValueChange", "(label: string) => void", "Required"],
    ],
  ],
  slider: [
    "Slider",
    "slider",
    "Pass a number for one thumb or a pair for a range. Use steps for uneven intervals.",
    [
      ["value", "number | [number, number]", "Required"],
      ["onChange", "(value: SliderValue) => void", "Required"],
      ["min", "number", "0"],
      ["max", "number", "100"],
      ["step", "number", "1"],
      ["steps", "number[]"],
      disabled,
    ],
  ],
  stepper: [
    "NumberField",
    "number-field",
    "Set min and max to keep the quantity in range. Handle null when someone clears the field.",
    [
      ["value", "number | null"],
      ["onValueChange", "(value: number | null) => void"],
      ["min", "number"],
      ["max", "number"],
      ["step", "number", "1"],
    ],
  ],
  "copy-button": [
    "CopyButton",
    "copy-button",
    "Use HTTPS or localhost for clipboard access. The button confirms a successful copy and reports a failed attempt.",
    [["text", "string", "Required"]],
  ],
  layout: [
    "Layout",
    "layout",
    "Give each pane a stable ID and set grow on one pane. Save the widths from onLayoutChange to restore them later.",
    [
      ["panes", "readonly SplitPane[]", "Required"],
      ["variant", "flat | inset", "flat"],
      ["layout", "Record<string, unknown>"],
      ["onLayoutChange", "(widths: Record<string, number>) => void"],
    ],
  ],
};
export function ApiReference({ item }: { item: Item }) {
  const [name, file, hint, rows] = docs[item.slug];
  return (
    <section id="api-reference" className="doc-section">
      <h2>API reference</h2>
      <p>{hint}</p>
      <h3>
        <code>{name}</code> props
      </h3>
      <table aria-label={name + " props"}>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, type, value]) => (
            <tr key={key}>
              <th scope="row">
                <code>{key}</code>
              </th>
              <td>
                <code>{type}</code>
              </td>
              <td>{value ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function basicExample(item: Item) {
  const [name, file] = docs[item.slug];
  return directUsage(item.slug, name, file);
}
