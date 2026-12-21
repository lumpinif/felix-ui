"use client";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import { Volume2, Volume1, VolumeX } from "lucide-react";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
export default function Volume({
  edge,
  step = "1",
  tint = "blue",
}: {
  edge?: SurfaceVariant;
  step?: string;
  tint?: "blue" | "green" | "violet";
}) {
  const [level, setLevel] = useState(64);
  const Icon = level === 0 ? VolumeX : level < 50 ? Volume1 : Volume2;
  return (
    <Surface variant={edge} className="volume">
      <Icon aria-hidden size={16} strokeWidth={1.6} />
      <Slider
        label="Volume"
        value={level}
        onChange={(n) => {
          if (typeof n === "number") setLevel(n);
        }}
        step={Number(step)}
        min={0}
        max={100}
        showValue={false}
        trackClassName="border-0"
        renderPreview={(n) => <AnimatedNumber value={n} suffix="%" />}
        className="h-7 mb-0"
        fillStyle={{
          background: {
            blue: "var(--fluid-accent)",
            green: "#30bf78",
            violet: "#8665ff",
          }[tint],
        }}
      />
      <output>
        <AnimatedNumber value={level} suffix="%" />
      </output>
    </Surface>
  );
}
