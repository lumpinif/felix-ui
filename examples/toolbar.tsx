import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import {
  Toolbar,
  ToolbarToggle,
  ToolbarSeparator,
} from "@/components/ui/toolbar";
import { Bold, Italic, Underline, Strikethrough, Code } from "lucide-react";
export default function FormatToolbar({
  edge,
  side = "top",
}: {
  edge?: SurfaceVariant;
  side?: "top" | "bottom";
}) {
  return (
    <Surface variant={edge} asChild>
      <Toolbar
        tooltipSide={side}
        variant="ghost"
        size="compact"
        aria-label="Text formatting"
        className="format"
      >
        <ToolbarToggle label="Bold">
          <Bold />
        </ToolbarToggle>
        <ToolbarToggle label="Italic">
          <Italic />
        </ToolbarToggle>
        <ToolbarToggle label="Underline">
          <Underline />
        </ToolbarToggle>
        <ToolbarToggle label="Strikethrough">
          <Strikethrough />
        </ToolbarToggle>
        <ToolbarSeparator />
        <ToolbarToggle label="Inline code">
          <Code />
        </ToolbarToggle>
      </Toolbar>
    </Surface>
  );
}
