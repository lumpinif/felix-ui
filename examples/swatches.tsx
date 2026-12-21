import { Check } from "lucide-react";
import { Choice } from "@/components/ui/choice";
const colors = {
  Coral: "#ff5865",
  Orange: "#ff9f0a",
  Green: "#30c36a",
  Blue: "#168aff",
  Indigo: "#7565fa",
  Purple: "#ca5be7",
};
export default function Swatches() {
  return (
    <Choice
      className="colors"
      defaultValue="Blue"
      aria-label="Accent color"
      items={Object.entries(colors).map(([label, color]) => ({
        label,
        value: label,
        content: (
          <span style={{ background: color }}>
            <Check size={15} strokeWidth={3} />
          </span>
        ),
      }))}
    />
  );
}
