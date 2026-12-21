import { Button as BaseButton } from "@base-ui/react/button";
import { SidebarGroup } from "@/components/ui/sidebar";
export const accounts = [
  { name: "All Inboxes", color: "" },
  { name: "Studio", color: "#ff9f0a" },
  { name: "Personal", color: "#635ce1" },
  { name: "Future", color: "#38b8ce" },
  { name: "Fly", color: "#ff375f" },
];
export const mail = [
  [
    1,
    0,
    "Maya Chen",
    "Design review",
    "The new inbox is ready for a review. Can we walk through the details together on Thursday?",
    "9:42 AM",
  ],
  [
    2,
    0,
    "Alex Kim",
    "Weekend plans",
    "I found a quiet spot by the lake. Let’s meet at the station around ten.",
    "9:18 AM",
  ],
  [
    3,
    0,
    "Linear",
    "Weekly summary",
    "Six issues closed this week. The next milestone is ready for testing.",
    "8:54 AM",
  ],
  [
    4,
    0,
    "Sam Rivera",
    "Flight details",
    "I’ve saved our seats for the morning flight. See you at the gate.",
    "8:30 AM",
  ],
  [
    1,
    0,
    "Nora Patel",
    "New prototypes",
    "I added two options for the sidebar. Try switching between them at different widths.",
    "7:16 AM",
  ],
  [
    2,
    0,
    "Robin Hayes",
    "Friday dinner",
    "The reservation is confirmed for seven. Bring a friend if you like.",
    "Yesterday",
  ],
  [
    1,
    1,
    "Figma",
    "New comment",
    "Maya left a note on your latest design.",
    "9:33 AM",
  ],
  [
    2,
    1,
    "Calendar",
    "Lunch tomorrow",
    "The invitation was accepted.",
    "8:50 AM",
  ],
  [
    3,
    1,
    "GitHub",
    "Review requested",
    "Your teammate requested a review on the latest update.",
    "8:15 AM",
  ],
  [
    4,
    2,
    "Atlas Air",
    "Spring fares",
    "New routes to the coast are available this week.",
    "7:20 AM",
  ],
  [
    2,
    3,
    "Jamie Lee",
    "Shared an album",
    "Here are the photos from our hike.",
    "Yesterday",
  ],
  [
    3,
    4,
    "Design Club",
    "New discussion",
    "How does your team test keyboard navigation?",
    "Monday",
  ],
] as const;
export type Letter = (typeof mail)[number];
export function Mark() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" width={22}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M22 23H78A10 10 0 0 1 88 33V67A10 10 0 0 1 78 77H22A10 10 0 0 1 12 67V33A10 10 0 0 1 22 23Z M21.18 28.79L50 44.17L78.82 28.79A2.5 2.5 0 0 1 81.18 33.21L51.18 49.21A2.5 2.5 0 0 1 48.82 49.21L18.82 33.21A2.5 2.5 0 0 1 21.18 28.79Z M43 54A3.5 3.5 0 0 1 46.5 57.5V64.5A3.5 3.5 0 0 1 39.5 64.5V57.5A3.5 3.5 0 0 1 43 54Z M57 54A3.5 3.5 0 0 1 60.5 57.5V64.5A3.5 3.5 0 0 1 53.5 64.5V57.5A3.5 3.5 0 0 1 57 54Z"
      />
    </svg>
  );
}

export function MailRows({
  shown,
  message,
  read,
  onOpen,
}: {
  shown: readonly Letter[];
  message?: Letter;
  read: ReadonlySet<Letter>;
  onOpen: (message: Letter) => void;
}) {
  return (
    <div className="mail-rows">
      {shown.length === 0 ? (
        "No messages found."
      ) : (
        <SidebarGroup count={shown.length}>
          {(refs) =>
            shown.map((m, i) => (
              <BaseButton
                key={m[3]}
                ref={refs[i]}
                aria-pressed={message === m}
                onClick={() => onOpen(m)}
              >
                <i style={{ background: accounts[m[0]].color }}>{m[2][0]}</i>
                <span>
                  <span className="mail-from">
                    <b style={{ fontWeight: read.has(m) ? 400 : 600 }}>
                      {m[2]}
                    </b>
                    <small>{m[5]}</small>
                  </span>
                  <span>{m[3]}</span>
                  <span className="mail-snippet">{m[4]}</span>
                </span>
              </BaseButton>
            ))
          }
        </SidebarGroup>
      )}
    </div>
  );
}
