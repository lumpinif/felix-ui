"use client";
import { Button as BaseButton } from "@base-ui/react/button";
import { useState } from "react";
import {
  ArrowLeft,
  Inbox,
  Star,
  Send,
  Tag,
  Users,
  MessagesSquare,
} from "lucide-react";
import {
  Sidebar,
  SidebarGroup,
  sidebarLabelFits,
} from "@/components/ui/sidebar";
import { Tooltip, TooltipGroup } from "@/components/ui/tooltip";
import { Layout } from "@/components/ui/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { mail, Mark, MailRows, type Letter } from "./mail-example";
import "./mail-demo.css";
import "./sidebar.css";

const groups = [
  {
    title: "Mailboxes",
    items: [
      { name: "Inbox", icon: Inbox, messages: mail.filter((m) => m[1] === 0) },
      { name: "Starred", icon: Star, messages: [mail[0], mail[4], mail[9]] },
      { name: "Sent", icon: Send, messages: [mail[6], mail[7]] },
    ],
  },
  {
    title: "Categories",
    items: [
      { name: "Promotions", icon: Tag, messages: [mail[9]] },
      { name: "Social", icon: Users, messages: [mail[10]] },
      { name: "Forums", icon: MessagesSquare, messages: [mail[11]] },
    ],
  },
];
export default function SidebarExample({
  variant = "neutral",
  size = "default",
  labels = "all",
  layout = "flat",
}: {
  variant?: "neutral" | "accent";
  size?: "default" | "compact";
  labels?: "all" | "icons";
  layout?: "flat" | "floating" | "inset";
}) {
  const [current, select] = useState(groups[0].items[0]);
  const [query, search] = useState("");
  const [message, open] = useState<Letter>();
  const [read, mark] = useState<Set<Letter>>(() => new Set());
  const shown = current.messages.filter((m) =>
    m.slice(2, 5).join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const navigation = (
    <Sidebar
      aria-label="Folders"
      variant={variant}
      size={size}
      collapsible
      className="mail-nav folder-nav"
    >
      <div className="mail-brand">
        <Mark />
        <span data-sidebar-label>Peekat Email</span>
      </div>
      <TooltipGroup>
        {groups.map((group) => (
          <div className="folder-section" key={group.title}>
            <div className="folder-heading">
              <span data-sidebar-label>{group.title}</span>
            </div>
            <SidebarGroup count={group.items.length}>
              {(refs) =>
                group.items.map((item, i) => {
                  const { name, icon: Icon } = item;
                  const count = item.messages.filter(
                    (m) => !read.has(m),
                  ).length;
                  return (
                    <Tooltip key={name} label={name} skip={sidebarLabelFits}>
                      <BaseButton
                        type="button"
                        ref={refs[i]}
                        aria-label={name}
                        aria-pressed={current === item}
                        onClick={() => {
                          select(item);
                          open(undefined);
                          search("");
                        }}
                      >
                        <Icon size={16} />
                        <span data-sidebar-label>{name}</span>
                        {name === "Inbox" && count > 0 && (
                          <small>
                            <AnimatedNumber value={count} />
                          </small>
                        )}
                      </BaseButton>
                    </Tooltip>
                  );
                })
              }
            </SidebarGroup>
          </div>
        ))}
      </TooltipGroup>
      <div className="folder-profile">
        <i>F</i>
        <span data-sidebar-label>Felix</span>
      </div>
    </Sidebar>
  );
  const content = message ? (
    <div className="letter">
      <Button
        variant="ghost"
        size="icon-compact"
        aria-label="Back to messages"
        onClick={() => open(undefined)}
      >
        <ArrowLeft />
      </Button>
      <h4>{message[3]}</h4>
      <div>
        {current.name === "Sent" ? "To " : ""}
        {message[2]} · {message[5]}
      </div>
      <section>{message[4]}</section>
    </div>
  ) : (
    <>
      <div className="mail-head">
        <div className="mail-title">
          <b>{current.name}</b>
        </div>
        <Input
          type="search"
          size="compact"
          placeholder="Search mail"
          aria-label="Search mail"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <MailRows
        key={current.name}
        shown={shown}
        read={read}
        onOpen={(m) => {
          open(m);
          mark((prev) => new Set(prev).add(m));
        }}
      />
    </>
  );
  return (
    <div className="folder-demo">
      <Layout
        key={labels}
        variant={layout === "flat" ? "flat" : "inset"}
        panes={[
          {
            id: "folders",
            label: "Navigation",
            initial: labels === "icons" ? 52 : 184,
            min: 52,
            max: 252,
            sidebar: true,
            plain: layout === "inset",
            content: navigation,
          },
          {
            id: "messages",
            label: "Messages",
            grow: true,
            min: 144,
            plain: layout === "floating",
            content,
          },
        ]}
      />
    </div>
  );
}
