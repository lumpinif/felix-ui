import { CodeBlock } from "@/components/ui/code-block";

const code = `import { Button } from "@/components/felix/ui/button"

export function Save() {
  return <Button variant="primary">Save changes</Button>
}`;

export default function CodeSample({
  lines,
  wrap,
}: {
  lines?: "off" | "on";
  wrap?: "off" | "on";
}) {
  return (
    <div className="w-[90%] min-w-0 max-w-xl">
      <CodeBlock
        title="save.tsx"
        code={code}
        lineNumbers={lines === "on"}
        wrap={wrap === "on"}
      />
    </div>
  );
}
