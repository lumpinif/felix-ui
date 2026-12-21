"use client";
import { MotionConfig } from "motion/react";
import { ShapeProvider } from "@/lib/shape-context";
import { Sun, Moon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ComponentSearch } from "./search";
import { Button } from "./ui/button";
export function Frame({ children }: { children: React.ReactNode }) {
  const page = usePathname();
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {}
  }
  return (
    <MotionConfig reducedMotion="user">
      <ShapeProvider>
        <header>
          <nav className="wrap">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true" />
              Felix UI
            </Link>
            <Link
              className="navlink"
              aria-current={page.startsWith("/components") ? "page" : undefined}
              href="/components"
            >
              Components
            </Link>
            <ComponentSearch />
            <Button
              size="icon"
              variant="ghost"
              aria-label="Toggle color theme"
              onClick={toggle}
            >
              <Sun className="sun" />
              <Moon className="moon" />
            </Button>
          </nav>
        </header>
        {children}
      </ShapeProvider>
    </MotionConfig>
  );
}
