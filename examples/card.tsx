"use client";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  type CardProps,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
export default function CardExample({
  size,
  variant,
  edge,
}: Pick<CardProps, "size" | "variant" | "edge">) {
  const [on, set] = useState(true);
  return (
    <Card
      size={size}
      variant={variant}
      edge={edge}
      className="w-[90%] max-w-[340px]"
    >
      <CardHeader>
        <CardTitle>Weekly digest</CardTitle>
        <CardDescription>Get a summary every Monday.</CardDescription>
      </CardHeader>
      <CardContent>
        <Switch
          size="compact"
          className="gap-2 px-0"
          label="Email updates"
          checked={on}
          onToggle={() => set(!on)}
        />
      </CardContent>
    </Card>
  );
}
