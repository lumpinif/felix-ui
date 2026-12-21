"use client";
import { ExpandingLabel } from "./expanding-label";
import { Choice } from "./choice";
import type { ReactNode } from "react";

export interface Segment<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}
export interface SegmentedControlProps<T extends string> {
  "aria-label": string;
  items: readonly Segment<T>[];
  value: T;
  onValueChange: (value: T) => void;
  variant?: "neutral" | "subtle" | "accent";
  size?: "default" | "compact";
  labels?: "all" | "selected" | "icons";
}
export function SegmentedControl<T extends string>({
  items,
  variant = "neutral",
  size = "default",
  labels = "all",
  ...props
}: SegmentedControlProps<T>) {
  return (
    <Choice
      {...props}
      className={["ranges", variant, size].join(" ")}
      showSelection
      items={items.map(({ icon, ...item }) => ({
        ...item,
        content: (
          <>
            {icon}
            {icon ? (
              <ExpandingLabel
                visible={
                  labels === "all" ||
                  (labels === "selected" && item.value === props.value)
                }
              >
                {item.label}
              </ExpandingLabel>
            ) : (
              item.label
            )}
          </>
        ),
      }))}
    />
  );
}
