"use client";
import { useState } from "react";
import { Inbox, Info, Tag, Users, MessagesSquare } from "lucide-react";
import { CategoryChips } from "@/components/ui/category-chips";

export const categories = [
  {
    label: "Primary",
    icon: Inbox,
    count: 16,
    suffix: "+",
    color: "light-dark(#007aff,#0a84ff)",
    more: "1 more from other categories",
  },
  {
    label: "Updates",
    icon: Info,
    count: 70,
    suffix: "+",
    color: "light-dark(#ff9500,#ff9f0a)",
    darkInk: true,
  },
  {
    label: "Promotions",
    icon: Tag,
    count: 14,
    suffix: "+",
    color: "light-dark(#34c759,#30d158)",
    darkInk: true,
  },
  {
    label: "Social",
    icon: Users,
    count: 3,
    suffix: "+",
    color: "light-dark(#30b0c7,#40c8e0)",
    darkInk: true,
  },
  {
    label: "Forums",
    icon: MessagesSquare,
    count: 115,
    suffix: "+",
    color: "light-dark(#af52de,#bf5af2)",
  },
];
export default function Category() {
  const [category, select] = useState("Primary");
  return (
    <CategoryChips
      aria-label="Inbox category"
      items={categories}
      value={category}
      onValueChange={select}
    />
  );
}
