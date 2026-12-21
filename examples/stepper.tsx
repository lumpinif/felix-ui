"use client";
import { useState } from "react";
import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import { AnimatedNumber } from "@/components/ui/animated-number";
import {
  NumberField,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldSteppers,
} from "@/components/ui/number-field";
export default function Stepper({
  edge,
  step = "1",
}: {
  edge?: SurfaceVariant;
  step?: "1" | "5" | "10";
}) {
  const [value, setValue] = useState<number | null>(12);
  return (
    <NumberField
      step={Number(step)}
      aria-label="Quantity"
      value={value}
      onValueChange={setValue}
      min={1}
      max={99}
      steppers={false}
      className="quantity"
    >
      <Surface variant={edge}>
        <NumberFieldSteppers layout="split">
          <NumberFieldDecrement />
          <span className="digits">
            <NumberFieldInput />
            {value !== null && <AnimatedNumber value={value} aria-hidden />}
          </span>
          <NumberFieldIncrement />
        </NumberFieldSteppers>
      </Surface>
    </NumberField>
  );
}
