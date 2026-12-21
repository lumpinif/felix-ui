"use client";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { useState } from "react";
import { Inbox, Plus } from "lucide-react";
import { Choice } from "@/components/ui/choice";
import { Surface, type SurfaceVariant } from "@/components/ui/surface";
import { Reveal } from "@/components/ui/reveal";
import { Tooltip, TooltipGroup } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
const accounts = [
  { name: "Studio", initial: "S", color: "#ff9f0a", count: 18 },
  { name: "Personal", initial: "P", color: "#5e5ce6", count: 1 },
  { name: "Future", initial: "Fu", color: "#40c8e0", count: 5 },
  { name: "Fly", initial: "Fy", color: "#ff375f", count: 15 },
  { name: "Demo", initial: "D", color: "#30d158", count: 0 },
];
export default function AccountSwitcher({
  edge,
  actionDisplay = "reveal",
}: {
  edge?: SurfaceVariant;
  actionDisplay?: "reveal" | "always" | "hidden";
}) {
  const [selected, select] = useState("Future");
  const [added, setAdded] = useState(false);
  const visible = added ? accounts : accounts.slice(0, -1);
  const action =
    added || actionDisplay === "hidden" ? null : (
      <Tooltip side="bottom" label="Add account">
        <Button
          variant="ghost"
          size="icon-compact"
          aria-label="Add account"
          onClick={() => {
            setAdded(true);
            select("Demo");
          }}
        >
          <Plus />
        </Button>
      </Tooltip>
    );
  const choices = (
    <Choice
      className="accounts"
      aria-label="Inbox"
      value={selected}
      onValueChange={select}
      showSelection
      items={[
        {
          value: "all",
          label: "All accounts",
          hint: "All accounts",
          content: <Inbox size={14} />,
        },
        ...visible.map(({ name, initial, color, count }) => ({
          value: name,
          label: name + ", " + count + " unread",
          hint: name.toLowerCase() + "@example.com",
          content: (
            <span style={{ backgroundColor: color }}>
              {initial}
              {count > 0 && (
                <b>
                  <AnimatedNumber value={count} />
                </b>
              )}
            </span>
          ),
        })),
      ]}
    />
  );
  return (
    <TooltipGroup>
      <div className="account-preview">
        <Surface variant={edge} className="account-surface">
          {action ? (
            <Reveal pinned={actionDisplay === "always"} trailing={action}>
              {choices}
            </Reveal>
          ) : (
            choices
          )}
        </Surface>
      </div>
    </TooltipGroup>
  );
}
