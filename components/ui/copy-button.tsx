"use client";
import { useEffect, useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
export function CopyButton({ text }: { text: string }) {
  const [state, set] = useState("Copy");
  useEffect(() => {
    if (state === "Copy") return;
    const id = setTimeout(() => set("Copy"), 2200);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <Button
      type="button"
      size="compact"
      variant="ghost"
      leadingIcon={state === "Copied" ? Check : Copy}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Copy failed");
        }
      }}
    >
      <span aria-live="polite">{state}</span>
    </Button>
  );
}
