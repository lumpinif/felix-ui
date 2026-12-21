"use client";
import { useState } from "react";
import { Calendar, CalendarDays, CalendarRange } from "lucide-react";
import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import {
  SegmentedControl,
  type SegmentedControlProps,
} from "@/components/ui/segmented-control";
const options = [
  { label: "Day", icon: Calendar },
  { label: "Week", icon: CalendarRange },
  { label: "Month", icon: CalendarDays },
];
type Settings = Pick<
  SegmentedControlProps<string>,
  "size" | "variant" | "labels"
> & { edge?: SurfaceVariant; icons?: "on" | "off" };
export default function Range({
  edge,
  variant = "neutral",
  size = "default",
  labels = "all",
  icons = "off",
}: Settings) {
  const [range, setRange] = useState("Week");
  const control = (
    <SegmentedControl
      aria-label="Time range"
      value={range}
      onValueChange={setRange}
      variant={variant}
      size={size}
      labels={labels}
      items={options.map(({ label, icon: Icon }) => ({
        value: label,
        label,
        icon:
          icons === "on" || labels !== "all" ? (
            <Icon aria-hidden size={14} />
          ) : null,
      }))}
    />
  );
  return variant === "subtle" ? (
    control
  ) : (
    <Surface variant={edge}>{control}</Surface>
  );
}
