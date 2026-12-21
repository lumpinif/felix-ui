"use client";
import { useRender } from "@base-ui/react/use-render";
import { type ReactElement, type ComponentProps } from "react";
import "./surface.css";

export type SurfaceVariant = "highlight" | "plain";

export function Surface({
  variant,
  asChild = false,
  children,
  render,
  ref,
  shape = "pill",
  ...props
}: ComponentProps<"div"> & {
  variant?: SurfaceVariant;
  shape?: "pill" | "rounded";
  asChild?: boolean;
  render?: ReactElement;
}) {
  return useRender({
    defaultTagName: "div",
    ref,
    render: render ?? (asChild ? (children as ReactElement) : undefined),
    props: {
      ...props,
      ...(!asChild && children !== undefined ? { children } : {}),
      "data-surface": variant ?? "highlight",
      "data-shape": shape,
    },
  });
}
