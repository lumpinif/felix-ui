import type { Item } from "./catalog";
const snippets: Record<Item["slug"], string> = {
  toolbar: `<Toolbar aria-label="Formatting">
  <ToolbarToggle>Bold</ToolbarToggle>
  <ToolbarToggle>Italic</ToolbarToggle>
</Toolbar>`,
  "ratio-bar": `<RatioBar segments={[
  { label: "Used", value: 72, color: "#168aff" },
  { label: "Free", value: 28, color: "#92929c" },
]} />`,
  switch: `<Switch label="Alerts" checked={enabled} onToggle={() => setEnabled(!enabled)} />`,
  checkbox: "<label><Checkbox defaultChecked /> Publish notes</label>",
  tabs: `<SegmentedControl aria-label="View" value={view} onValueChange={setView}
  items={[{ label: "Day", value: "day" }, { label: "Week", value: "week" }]} />`,
  button: '<Button variant="secondary" size="compact">Save draft</Button>',
  sidebar: `<Sidebar aria-label="Folders">
  <SidebarGroup count={2}>
    {refs => <>
      <a ref={refs[0]} href="/inbox" aria-current="page">Inbox</a>
      <a ref={refs[1]} href="/sent">Sent</a>
    </>}
  </SidebarGroup>
</Sidebar>`,
  card: `<Card variant="raised">
  <CardHeader><CardTitle>Weekly digest</CardTitle></CardHeader>
  <CardContent>Every Monday at 9 AM</CardContent>
</Card>`,
  input: '<Input aria-label="Search mail" shape="pill" type="search" />',
  tooltip: `<TooltipGroup openDelay={200}>
  <Tooltip label="Save a local copy"><button>Download</button></Tooltip>
</TooltipGroup>`,
  "code-block":
    '<CodeBlock language="tsx" code="const count = 42" lineNumbers />',
  "account-switcher": `<Choice aria-label="Account" defaultValue="work" items={[
  { label: "Work", value: "work", content: "W" },
  { label: "Personal", value: "personal", content: "P" },
]} />`,
  swatches: `<Choice aria-label="Accent" defaultValue="blue" items={[
  { label: "Blue", value: "blue", content: <span style={{color:"blue"}}>●</span> },
  { label: "Red", value: "red", content: <span style={{color:"red"}}>●</span> },
]} />`,
  category: `<CategoryChips aria-label="Folders" value={folder} onValueChange={setFolder}
  items={[
    { label: "Inbox", count: 6, color: "#168aff", icon: Inbox },
    { label: "Sent", count: 2, color: "#30bf78", icon: Send },
  ]} />`,
  slider:
    '<Slider label="Volume" value={level} onChange={setLevel} step={2} />',
  stepper:
    '<NumberField aria-label="Quantity" defaultValue={1} min={1} max={99} />',
  "copy-button": '<CopyButton text="#0A84FF" />',
  layout: `<Layout variant="inset" panes={[
  { id: "nav", label: "Folders", initial: 180, content: "Inbox" },
  { id: "main", label: "Messages", grow: true, content: "No messages" },
]} />`,
};
const parts: Partial<Record<Item["slug"], string>> = {
  toolbar: ", ToolbarToggle",
  sidebar: ", SidebarGroup",
  card: ", CardHeader, CardTitle, CardContent",
  tooltip: ", TooltipGroup",
};
const state: Partial<Record<Item["slug"], string>> = {
  switch: "const [enabled, setEnabled] = useState(true)",
  tabs: 'const [view, setView] = useState("day")',
  category: 'const [folder, setFolder] = useState("Inbox")',
  slider: "const [level, setLevel] = useState<number | [number, number]>(50)",
};
export function directUsage(slug: Item["slug"], name: string, file: string) {
  const setup = state[slug];
  return [
    '"use client"',
    setup && 'import { useState } from "react"',
    slug === "category" && 'import { Inbox, Send } from "lucide-react"',
    `import { ${name}${parts[slug] ?? ""} } from "@/components/felix/ui/${file}"`,
    "\nexport default function BasicExample() {",
    setup && "  " + setup,
    "  return (",
    snippets[slug].replace(/^/gm, "    "),
    "  )",
    "}",
  ]
    .filter(Boolean)
    .join("\n");
}
