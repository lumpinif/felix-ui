"use client";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { RatioBar } from "@/components/ui/ratio-bar";
import { Tooltip, TooltipGroup } from "@/components/ui/tooltip";
const sets = {
  tasks: [
    { label: "Done", value: 28, color: "#30bf78" },
    { label: "Active", value: 14, color: "#178cff" },
    { label: "Planned", value: 8, color: "#92929c" },
  ],
  storage: [
    { label: "Photos", value: 72, color: "#178cff" },
    { label: "Files", value: 32, color: "#ff9f0a" },
    { label: "Free", value: 24, color: "#92929c" },
  ],
  inbox: [
    { label: "Primary", value: 32, color: "#178cff" },
    { label: "Updates", value: 86, color: "#ff9f0a" },
    { label: "Offers", value: 21, color: "#30d158" },
    { label: "Social", value: 13, color: "#40c8e0" },
    { label: "Forums", value: 91, color: "#bf5af2" },
  ],
};
type Props = {
  data?: keyof typeof sets;
  display?: "legend" | "total" | "bar";
  style?: "split" | "joined" | "rounded";
  height?: string;
};
export default function Summary({
  data = "tasks",
  display = "legend",
  style = "split",
  height = "6",
}: Props) {
  const segments = sets[data];
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const unit = { tasks: "tasks", storage: "GB", inbox: "unread" }[data];
  return (
    <div className="summary">
      {display === "total" && (
        <div>
          <strong>
            <AnimatedNumber value={total} />
          </strong>{" "}
          {unit}
        </div>
      )}
      <TooltipGroup>
        <RatioBar
          segments={segments}
          gap={style === "joined" ? 0 : 2}
          rounded={style === "rounded"}
          thickness={Number(height)}
          renderSegment={({ label, value }, bar) => (
            <Tooltip label={label + " · " + value + " " + unit}>{bar}</Tooltip>
          )}
        />
      </TooltipGroup>
      {display === "legend" && (
        <div className="legend">
          {segments.map((s) => (
            <span key={s.label}>
              <i style={{ background: s.color }} />
              {s.label} <AnimatedNumber value={s.value} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
