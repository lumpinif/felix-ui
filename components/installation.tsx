"use client";
import { useState, useEffect } from "react";
import { CodeBlock } from "./ui/code-block";
import { SegmentedControl } from "./ui/segmented-control";
const runners = { pnpm: "pnpm dlx", npm: "npx", yarn: "yarn dlx", bun: "bunx" };
export function Installation({ slug }: { slug: string }) {
  const [manager, select] = useState<keyof typeof runners>("pnpm");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  return (
    <section className="doc-section" id="installation">
      <h2>Installation</h2>
      <p>
        Run this command in a React 19 project with Tailwind CSS 4 and{" "}
        <a href="https://ui.shadcn.com/docs/installation">shadcn configured</a>.
        It adds the component, an example and their dependencies.
      </p>
      {origin ? (
        <CodeBlock
          language="bash"
          wrap
          title={
            <SegmentedControl
              aria-label="Package manager"
              size="compact"
              items={Object.keys(runners).map((label) => ({
                label,
                value: label as keyof typeof runners,
              }))}
              value={manager}
              onValueChange={select}
            />
          }
          code={
            runners[manager] +
            " shadcn@latest add " +
            origin +
            "/r/" +
            slug +
            ".json"
          }
        />
      ) : (
        <div className="h-26" />
      )}
      <p>
        Import the theme once after Tailwind. It sets global colors and
        typography. Adjust the path to match your project.
      </p>
      <CodeBlock
        language="css"
        title="app/globals.css"
        code={'@import "../components/felix/theme.css";'}
      />
    </section>
  );
}
