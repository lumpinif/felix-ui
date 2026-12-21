"use client";
import { Button as BaseButton } from "@base-ui/react/button";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  CodeXml,
  CornerDownLeft,
  LayoutGrid,
  Users,
  PanelTop,
  PanelLeft,
  ChartNoAxesGantt,
  ToggleRight,
  Palette,
  MinusSquare,
  Tags,
  SlidersHorizontal,
  SquareCheck,
  Columns3,
  MousePointerClick,
  Copy,
  PanelTopOpen,
  PanelsTopLeft,
  MessageSquare,
  TextCursorInput,
} from "lucide-react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { CommandDialog } from "./ui/command";
import { catalog, groups } from "@/lib/catalog";
import { SelectionHighlight } from "./selection-highlight";
const icons = {
  "code-block": CodeXml,
  "account-switcher": Users,
  toolbar: PanelTop,
  sidebar: PanelLeft,
  "ratio-bar": ChartNoAxesGantt,
  switch: ToggleRight,
  swatches: Palette,
  stepper: MinusSquare,
  category: Tags,
  slider: SlidersHorizontal,
  checkbox: SquareCheck,
  tabs: Columns3,
  button: MousePointerClick,
  "copy-button": Copy,
  card: PanelTopOpen,
  layout: PanelsTopLeft,
  tooltip: MessageSquare,
  input: TextCursorInput,
};
const options = [
  {
    label: "",
    items: [
      { name: "All components", slug: "", description: "", Icon: LayoutGrid },
    ],
  },
  ...groups.map((label) => ({
    label,
    items: catalog
      .filter((item) => item.group === label)
      .map(({ slug, name, description }) => ({
        name,
        slug,
        description,
        Icon: icons[slug],
      })),
  })),
];
type Option = (typeof options)[number]["items"][number];

function matchesOption(item: Option, query: string) {
  const words = query.trim().toLowerCase().split(/\s+/);
  const name = item.name.toLowerCase();
  const text = [name, item.slug, item.description].join(" ").toLowerCase();
  return words.every((word) => {
    if (text.includes(word)) return true;
    // Keep abbreviated component names searchable, e.g. "btn" or "sgmt".
    let start = 0;
    for (const letter of word) {
      const index = name.indexOf(letter, start);
      if (index === -1) return false;
      start = index + 1;
    }
    return true;
  });
}

export function ComponentSearch() {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!e.repeat) setOpen((v) => !v);
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  function go(path: string) {
    setOpen(false);
    router.push(path);
  }
  return (
    <>
      <BaseButton
        className="search-link"
        type="button"
        aria-label="Search components"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Search size={15} />
        <span>Search components</span>
        <kbd>⌘ K</kbd>
      </BaseButton>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search components"
        description="Use the arrow keys to choose a component and Enter to open it."
      >
        <Autocomplete.Root
          inline
          open
          autoHighlight="always"
          keepHighlight
          items={options}
          itemToStringValue={(item: Option) => item.name}
          filter={matchesOption}
        >
          <div className="cmd-field">
            <Search size={18} />
            <Autocomplete.Input
              autoFocus
              placeholder="Search components…"
              aria-label="Search components"
            />
            <BaseButton
              onClick={() => setOpen(false)}
              aria-label="Close search"
            >
              <kbd>Esc</kbd>
            </BaseButton>
          </div>
          <Autocomplete.Empty className="cmd-empty">
            No components found.
          </Autocomplete.Empty>
          <Autocomplete.List
            ref={list}
            className="cmd-list"
            aria-label="Components"
          >
            <SelectionHighlight
              container={list}
              selector=".cmd-item[data-highlighted]"
            />
            <Autocomplete.Collection>
              {(group: (typeof options)[number]) => (
                <Autocomplete.Group key={group.label} items={group.items}>
                  {group.label && (
                    <Autocomplete.GroupLabel className="cmd-heading">
                      {group.label}
                    </Autocomplete.GroupLabel>
                  )}
                  <Autocomplete.Collection>
                    {(item: Option) => (
                      <Autocomplete.Item
                        key={item.slug}
                        className="cmd-item"
                        value={item}
                        onClick={() =>
                          go(
                            item.slug
                              ? "/components/" + item.slug
                              : "/components",
                          )
                        }
                      >
                        <item.Icon />
                        {item.name}
                        <CornerDownLeft />
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.Collection>
          </Autocomplete.List>
        </Autocomplete.Root>
        <footer>
          <kbd>↑</kbd>
          <kbd>↓</kbd>Navigate <kbd>↵</kbd>Open
        </footer>
      </CommandDialog>
    </>
  );
}
