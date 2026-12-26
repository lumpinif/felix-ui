"use client";
import { MotionConfig } from "motion/react";
import { ShapeProvider } from "@/lib/shape-context";
import { ArrowUpRight, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ComponentSearch } from "./search";
import { Button } from "./ui/button";

const repository = "https://github.com/lumpinif/felix-ui";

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
            <a
              className="repo-link"
              href={repository}
              target="_blank"
              rel="noreferrer"
              aria-label="Felix UI on GitHub"
            >
              <span>GitHub</span>
            </a>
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
        <footer className="wrap site-footer">
          <p>
            Built by Felix Lu
            <a
              href="https://x.com/felixlu1018"
              target="_blank"
              rel="noreferrer"
            >
              @felixlu1018 on X <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </p>
          <nav aria-label="Project links">
            <a href={repository} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={repository + "/issues"} target="_blank" rel="noreferrer">
              Issues
            </a>
            <a
              href={repository + "/blob/main/LICENSE"}
              target="_blank"
              rel="noreferrer"
            >
              MIT License
            </a>
          </nav>
        </footer>
      </ShapeProvider>
    </MotionConfig>
  );
}
