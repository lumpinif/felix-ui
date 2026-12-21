"use client";
import { useState } from "react";
import { Bookmark, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function Save({
  variant,
  size,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "compact";
}) {
  const [saved, setSaved] = useState(false);
  return (
    <Button
      variant={variant}
      size={size}
      aria-pressed={saved}
      leadingIcon={saved ? Check : Bookmark}
      onClick={() => setSaved(!saved)}
    >
      {saved ? "Saved" : "Save item"}
    </Button>
  );
}
