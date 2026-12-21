"use client";
import NumberFlow, {
  type NumberFlowProps,
  usePrefersReducedMotion,
} from "@number-flow/react";
import { useRef } from "react";
const timing = { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" };
export function AnimatedNumber({
  blur = true,
  onAnimationsStart,
  ...props
}: NumberFlowProps & { blur?: boolean }) {
  const reduce = usePrefersReducedMotion();
  const pulse = useRef<Animation | null>(null);
  return (
    <NumberFlow
      locales="en-US"
      transformTiming={timing}
      spinTiming={timing}
      opacityTiming={{ duration: 160, easing: "ease-out" }}
      {...props}
      animated={!reduce && (props.animated ?? true)}
      onAnimationsStart={(event) => {
        onAnimationsStart?.(event);
        if (!blur || reduce || !(event.target instanceof HTMLElement)) return;
        if (pulse.current?.playState === "running") return;
        pulse.current = event.target.animate(
          [
            { filter: "blur(0)" },
            { filter: "blur(1.3px)", offset: 0.28 },
            { filter: "blur(0)" },
          ],
          { duration: 180, easing: "ease-out" },
        );
      }}
    />
  );
}
