"use client";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
export default function Notifications({
  size,
}: {
  size?: "default" | "compact";
}) {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      size={size}
      checked={enabled}
      onToggle={() => setEnabled(!enabled)}
      label="Notifications"
    />
  );
}
