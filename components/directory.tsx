"use client";
import { useState } from "react";
import { catalog, groups } from "@/lib/catalog";
import { Tile } from "./demo";
import { SegmentedControl } from "./ui/segmented-control";
import { AnimatedNumber } from "./ui/animated-number";
export function Directory() {
  const [filter, select] = useState("All");
  const results = catalog.filter((x) => filter === "All" || x.group === filter);
  return (
    <main>
      <div className="filters">
        <h1>
          Components <AnimatedNumber value={results.length} />
        </h1>
        <SegmentedControl
          aria-label="Filter by group"
          size="compact"
          value={filter}
          onValueChange={select}
          items={["All", ...groups].map((label) => ({ value: label, label }))}
        />
      </div>
      <div className="tiles">
        {results.map((item) => (
          <Tile key={item.slug} item={item} />
        ))}
      </div>
    </main>
  );
}
