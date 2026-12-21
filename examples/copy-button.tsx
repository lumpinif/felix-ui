"use client";
import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import { CopyButton } from "@/components/ui/copy-button";
export default function ColorCode({ edge }: { edge?: SurfaceVariant }) {
  return (
    <Surface variant={edge} asChild>
      <div className="color-code">
        <i />
        #0A84FF
        <CopyButton text="#0A84FF" />
      </div>
    </Surface>
  );
}
