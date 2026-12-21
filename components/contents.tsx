"use client";
import { useEffect, useState } from "react";
import { SidebarGroup } from "./ui/sidebar";
const links = [
  ["playground", "Playground"],
  ["installation", "Installation"],
  ["usage", "Usage"],
  ["api-reference", "API reference"],
];
export function Contents() {
  const [active, set] = useState("playground");
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    function track() {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const usage = sections.find((s) => s.id === "usage");
      const usageAtEnd =
        bottom &&
        location.hash === "#usage" &&
        usage &&
        usage.getBoundingClientRect().top >= 27;
      const target = usageAtEnd
        ? usage
        : bottom
          ? sections.at(-1)
          : sections.findLast(
              (s) =>
                s.getBoundingClientRect().top <=
                Math.min(140, innerHeight * 0.2),
            );
      set(target?.id ?? "playground");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    window.addEventListener("hashchange", track);
    const observer = new ResizeObserver(track);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      window.removeEventListener("hashchange", track);
    };
  }, []);
  return (
    <nav className="doc-toc" aria-label="On this page">
      <strong>On this page</strong>
      <SidebarGroup count={links.length}>
        {(refs) =>
          links.map(([id, title], i) => (
            <a
              key={id}
              ref={refs[i]}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {title}
            </a>
          ))
        }
      </SidebarGroup>
    </nav>
  );
}
