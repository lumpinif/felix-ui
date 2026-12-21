"use client";
import { useHoverRefs } from "@/hooks/use-hover-refs";
import { useRef, type ReactNode } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useFluidHover } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";
import { Tooltip } from "./tooltip";
import { motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";

interface ChoiceItem<T> {
  value: T;
  label: string;
  content: ReactNode;
  hint?: string;
  disabled?: boolean;
}
type Props<T> = Pick<
  RadioGroup.Props<T>,
  | "aria-label"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "disabled"
  | "name"
> & {
  items: ChoiceItem<T>[];
  className?: string;
  showSelection?: boolean;
  gapClick?: boolean;
};
export function Choice<T extends string>({
  items,
  className = "",
  showSelection = false,
  gapClick = true,
  ...props
}: Props<T>) {
  const ref = useRef<HTMLDivElement>(null);
  const hover = useFluidHover(ref, {
    axis: "x",
    nearest: true,
    gapClick: gapClick ? { maxDistance: 4 } : false,
    isItemDisabled: (el) => el.hasAttribute("data-disabled"),
  });
  const refs = useHoverRefs(hover.registerItem, items.length);
  const reduce = useReducedMotion();
  const rect = showSelection
    ? hover.itemRects[items.findIndex((item) => item.value === props.value)]
    : undefined;
  return (
    <RadioGroup
      {...props}
      ref={ref}
      className={"choice " + className}
      {...hover.handlers}
    >
      <FluidHoverHighlight hover={hover} className="rounded-full" />
      {rect && (
        <motion.span
          aria-hidden
          className="choice-plate"
          initial={false}
          animate={{
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
          }}
          transition={reduce ? { duration: 0 } : spring.moderate}
        />
      )}
      {items.map((item, i) => {
        const radio = (
          <Radio.Root
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            ref={refs[i]}
            aria-label={item.label}
          >
            {item.content}
          </Radio.Root>
        );
        return item.hint ? (
          <Tooltip key={item.value} label={item.hint} side="bottom">
            {radio}
          </Tooltip>
        ) : (
          radio
        );
      })}
    </RadioGroup>
  );
}
