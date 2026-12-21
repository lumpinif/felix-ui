"use client";
import { useState, useId } from "react";
import { Settings, hasSettings } from "./settings";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type { Item } from "@/lib/catalog";
import { Button } from "./ui/button";
import { Tabs, TabsItem, TabsPanel } from "./ui/tabs";
import { Demo } from "./demo";
import { CopyButton } from "./ui/copy-button";
import { CodeBlock } from "./ui/code-block";
import { SegmentedControl } from "./ui/segmented-control";
import { Installation } from "./installation";
export function Playground({
  item,
  source,
  basic,
}: {
  item: Item;
  source: string;
  basic: string;
}) {
  const [mode, choose] = useState("playground");
  const [view, set] = useState(0);
  const [version, reset] = useState(0);
  const [panel, show] = useState(true);
  const [options, update] = useState<Record<string, string>>({});
  const attrs = Object.entries(options)
    .map(([k, v]) => k + '="' + v + '"')
    .join(" ");
  const example = source.match(/export default function (\w+)/)?.[1];
  const code = attrs ? `// <${example} ${attrs} />\n${source}` : source;
  const usage = `"use client"

import ${example} from "@/components/felix/examples/${item.slug}"

export default function Example() {
  return <${example}${attrs ? " " + attrs : ""} />
}`;
  const id = useId();
  const settings = panel && hasSettings(item) && (
    <Settings item={item} options={options} update={update} />
  );
  const wide = item.slug === "layout";
  return (
    <>
      <section id="playground">
        <h2>Playground</h2>
        <div className="play" data-example={item.slug}>
          <div className="tools">
            <Tabs
              size="compact"
              selectedIndex={view}
              onSelect={set}
              idPrefix={id}
              aria-label="Example view"
            >
              <TabsItem index={0} label="Preview" />
              <TabsItem index={1} label="Code" />
            </Tabs>
            {view ? (
              <CopyButton text={code} />
            ) : (
              <div className="flex items-center gap-1">
                {hasSettings(item) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Settings"
                    aria-expanded={panel}
                    onClick={() => show(!panel)}
                  >
                    <SlidersHorizontal size={15} />
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  leadingIcon={RotateCcw}
                  onClick={() => {
                    update({});
                    reset(version + 1);
                  }}
                >
                  Reset
                </Button>
              </div>
            )}
          </div>
          <TabsPanel index={0} selectedIndex={view} idPrefix={id}>
            <div className="studio">
              {wide && settings}
              <div className="stage">
                <Demo key={version} item={item} options={options} />
              </div>
              {!wide && settings}
            </div>
          </TabsPanel>
          <TabsPanel index={1} selectedIndex={view} idPrefix={id}>
            <CodeBlock code={code} hideHeader />
          </TabsPanel>
        </div>
      </section>
      <Installation slug={item.slug} />
      <section id="usage" className="doc-section">
        <h2>Usage</h2>
        <p>
          {mode === "basic"
            ? "Import the component directly and supply your own content."
            : hasSettings(item)
              ? "This example reflects your Playground settings."
              : "Start with the installed example and replace the sample data with your own."}
        </p>
        <CodeBlock
          title={
            <SegmentedControl
              aria-label="Usage example"
              size="compact"
              value={mode}
              onValueChange={choose}
              items={[
                { value: "playground", label: "Playground" },
                { value: "basic", label: "Basic" },
              ]}
            />
          }
          code={mode === "basic" ? basic : usage}
          wrap
        />
      </section>
    </>
  );
}
