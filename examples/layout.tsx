"use client";
import { Button as BaseButton } from "@base-ui/react/button";
import { useState, useRef } from "react";
import { Inbox, Search, X, ArrowLeft } from "lucide-react";
import {
  Layout,
  type SplitVariant,
  type SplitPane,
} from "@/components/ui/layout";
import {
  Sidebar,
  SidebarGroup,
  sidebarLabelFits,
} from "@/components/ui/sidebar";
import { Tooltip, TooltipGroup } from "@/components/ui/tooltip";
import { CategoryChips } from "@/components/ui/category-chips";
import { RatioBar } from "@/components/ui/ratio-bar";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Surface } from "@/components/ui/surface";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories } from "./category";
import "./mail-demo.css";

import { accounts, mail, Mark, MailRows, type Letter } from "./mail-example";
export default function LayoutExample({
  variant = "inset",
  panes = "3",
  sidebar = "plain",
}: {
  variant?: SplitVariant;
  panes?: "2" | "3";
  sidebar?: "plain" | "panel";
}) {
  const viewport = useRef<HTMLDivElement>(null);
  function revealPane(id: string) {
    const el = viewport.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const pane = el.querySelector<HTMLElement>(`[data-pane="${id}"]`);
    if (pane)
      el.scrollLeft +=
        pane.getBoundingClientRect().left - el.getBoundingClientRect().left;
  }
  const [account, choose] = useState(0);
  const [category, filter] = useState("Primary");
  const [message, open] = useState<Letter>();
  const [read, mark] = useState<Set<Letter>>(() => new Set());
  const [query, search] = useState<string | null>(null);
  const inbox = mail.filter((m) => !account || m[0] === account);
  const unread = (items: readonly Letter[]) =>
    items.filter((m) => !read.has(m)).length;
  const chips = categories
    .map(({ label, icon, color, darkInk }, i) => ({
      label,
      icon,
      color,
      darkInk,
      count: unread(inbox.filter((m) => m[1] === i)),
    }))
    .filter((_, i) => inbox.some((m) => m[1] === i));
  const shown = inbox.filter((m) =>
    query !== null
      ? m
          .slice(2, 5)
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      : categories[m[1]].label === category,
  );
  const reader = message ? (
    <div className="letter">
      <Button
        variant="ghost"
        size="icon-compact"
        aria-label="Back to messages"
        onClick={() => {
          open(undefined);
          revealPane("list");
        }}
      >
        <ArrowLeft />
      </Button>
      <h4>{message[3]}</h4>
      <div>
        {message[2]} · {message[5]}
      </div>
      <section>{message[4]}</section>
    </div>
  ) : (
    <div className="empty-mail">
      <Mark />
      <span>Select a message to read</span>
    </div>
  );
  const columns: SplitPane[] = [
    {
      id: "nav",
      label: "Accounts",
      sidebar: true,
      plain: sidebar === "plain",
      initial: 160,
      min: 52,
      max: 208,
      content: (
        <Sidebar aria-label="Mail accounts" className="mail-nav" collapsible>
          <div className="mail-brand">
            <Mark />
            <span data-sidebar-label>Peekat Email</span>
          </div>
          <TooltipGroup>
            <SidebarGroup count={accounts.length}>
              {(refs) =>
                accounts.map(({ name, color }, i) => (
                  <Tooltip key={name} label={name} skip={sidebarLabelFits}>
                    <BaseButton
                      aria-label={name}
                      ref={refs[i]}
                      aria-pressed={account === i}
                      onClick={() => {
                        choose(i);
                        filter("Primary");
                        open(undefined);
                        search(null);
                      }}
                    >
                      {i ? (
                        <i style={{ background: color }}>
                          {name.slice(0, i > 2 ? 2 : 1)}
                        </i>
                      ) : (
                        <Inbox size={16} />
                      )}
                      <span data-sidebar-label>{name}</span>
                      <small>
                        <AnimatedNumber
                          value={unread(mail.filter((m) => !i || m[0] === i))}
                        />
                      </small>
                    </BaseButton>
                  </Tooltip>
                ))
              }
            </SidebarGroup>
          </TooltipGroup>
        </Sidebar>
      ),
    },
    {
      id: "list",
      label: "Messages",
      initial: "30%",
      min: 244,
      max: panes === "3" ? 430 : undefined,
      grow: panes === "2",
      content:
        panes === "2" && message ? (
          reader
        ) : (
          <>
            <div className="mail-head">
              <div className="mail-title">
                {query === null ? (
                  <b>{accounts[account].name}</b>
                ) : (
                  <Input
                    autoFocus
                    type="search"
                    aria-label="Search mail"
                    placeholder="Search mail"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") search(null);
                    }}
                  />
                )}
                <Surface>
                  <Button
                    variant="ghost"
                    size="icon-compact"
                    aria-label={
                      query === null ? "Search mail" : "Close mail search"
                    }
                    onClick={() => search(query === null ? "" : null)}
                  >
                    {query === null ? <Search /> : <X />}
                  </Button>
                </Surface>
              </div>
              <div className="mail-total">
                <AnimatedNumber value={unread(inbox)} /> unread
              </div>
              <RatioBar
                segments={chips.map((c) => ({ ...c, value: c.count }))}
                thickness={4}
              />
            </div>
            {query === null && (
              <CategoryChips
                aria-label="Inbox category"
                items={chips}
                value={category}
                onValueChange={(v) => {
                  filter(v);
                  open(undefined);
                }}
              />
            )}
            <MailRows
              shown={shown}
              message={message}
              read={read}
              onOpen={(m) => {
                open(m);
                revealPane(panes === "2" ? "list" : "content");
                mark((prev) => new Set(prev).add(m));
              }}
            />
          </>
        ),
    },
  ];
  if (panes === "3")
    columns.push({
      id: "content",
      label: "Reader",
      min: 244,
      grow: true,
      content: reader,
    });
  return (
    <div className="layout-demo" ref={viewport}>
      <div style={{ minWidth: panes === "3" ? 800 : 436, height: "100%" }}>
        <Layout panes={columns} variant={variant} />
      </div>
    </div>
  );
}
