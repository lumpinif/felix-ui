"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Item } from "@/lib/catalog";
import Account from "@/examples/account-switcher";
import Toolbar from "@/examples/toolbar";
import Summary from "@/examples/ratio-bar";
import Notifications from "@/examples/switch";
import Swatches from "@/examples/swatches";
import Stepper from "@/examples/stepper";
import Category from "@/examples/category";
import Slider from "@/examples/slider";
import Tasks from "@/examples/checkbox";
import Range from "@/examples/tabs";
import Save from "@/examples/button";
import Copy from "@/examples/copy-button";
import CardExample from "@/examples/card";
import LayoutExample from "@/examples/layout";
import TextInput from "@/examples/input";
import Hint from "@/examples/tooltip";
import SidebarExample from "@/examples/sidebar";
import CodeSample from "@/examples/code-block";
const demos = {
  "code-block": CodeSample,
  sidebar: SidebarExample,
  card: CardExample,
  layout: LayoutExample,
  input: TextInput,
  tooltip: Hint,
  "account-switcher": Account,
  toolbar: Toolbar,
  "ratio-bar": Summary,
  switch: Notifications,
  swatches: Swatches,
  stepper: Stepper,
  category: Category,
  slider: Slider,
  checkbox: Tasks,
  tabs: Range,
  button: Save,
  "copy-button": Copy,
};
export function Demo({
  item,
  options,
  inert,
}: {
  item: Item;
  inert?: boolean;
  options?: Record<string, string>;
}) {
  const Example = demos[item.slug];
  return (
    <div className="demo" inert={inert}>
      <Example {...options} />
    </div>
  );
}
export function Tile({ item }: { item: Item }) {
  return (
    <article className="tile" data-preview={item.slug}>
      <Demo
        item={item}
        inert={
          item.slug === "code-block" ||
          item.slug === "layout" ||
          item.slug === "sidebar"
        }
      />
      <Link href={"/components/" + item.slug}>
        {item.name}
        <ArrowUpRight size={15} />
      </Link>
    </article>
  );
}
