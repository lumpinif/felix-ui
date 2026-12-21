"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { catalog, groups } from "@/lib/catalog";
import { Sidebar as Navigation, SidebarGroup } from "./ui/sidebar";
export function Sidebar() {
  const page = usePathname();
  return (
    <aside>
      <Navigation aria-label="Component library" variant="accent">
        <SidebarGroup count={1}>
          {(refs) => (
            <Link
              ref={refs[0]}
              href="/components"
              aria-current={page === "/components" ? "page" : undefined}
            >
              All components
            </Link>
          )}
        </SidebarGroup>
        {groups.map((group) => {
          const entries = catalog.filter((x) => x.group === group);
          return (
            <section key={group}>
              <h3>{group}</h3>
              <SidebarGroup count={entries.length}>
                {(refs) =>
                  entries.map((x, i) => {
                    const path = "/components/" + x.slug;
                    return (
                      <Link
                        key={path}
                        ref={refs[i]}
                        href={path}
                        aria-current={page === path ? "page" : undefined}
                      >
                        {x.name}
                      </Link>
                    );
                  })
                }
              </SidebarGroup>
            </section>
          );
        })}
      </Navigation>
    </aside>
  );
}
