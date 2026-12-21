"use client";
import {
  Tooltip,
  TooltipGroup,
  type TooltipSide,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Archive, Mail, Trash2 } from "lucide-react";
const actions = [
  { label: "Archive", icon: Archive },
  { label: "Move to trash", icon: Trash2 },
  { label: "Mark as unread", icon: Mail },
];
export default function Hints({
  side = "bottom",
  delay = "400",
}: {
  side?: TooltipSide;
  delay?: string;
}) {
  return (
    <TooltipGroup side={side} openDelay={Number(delay)}>
      <div className="flex gap-1">
        {actions.map(({ label, icon: Icon }) => (
          <Tooltip key={label} label={label}>
            <Button size="icon" variant="ghost" aria-label={label}>
              <Icon />
            </Button>
          </Tooltip>
        ))}
      </div>
    </TooltipGroup>
  );
}
