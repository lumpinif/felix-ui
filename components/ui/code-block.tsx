"use client";
// Adapted from Fluid Functionalism's CodeBlock. Use the same plain source for copy and highlighting.
import { useEffect, useState, type ReactNode } from "react";
import type { ThemedToken } from "shiki/core";
import { CopyButton } from "./copy-button";
import "./code-block.css";

type Language = "tsx" | "bash" | "css" | "text";
export interface CodeBlockProps {
  code: string;
  language?: Language;
  title?: ReactNode;
  lineNumbers?: boolean;
  wrap?: boolean;
  maxHeight?: number;
  hideHeader?: boolean;
}
export function CodeBlock({
  code,
  language = "tsx",
  title,
  lineNumbers = false,
  wrap = false,
  maxHeight = 480,
  hideHeader = false,
}: CodeBlockProps) {
  const [result, set] = useState<{
    code: string;
    language: Language;
    lines: ThemedToken[][];
  }>();
  useEffect(() => {
    if (language === "text") return;
    let current = true;
    import("./highlight")
      .then((m) => m.highlight(code, language))
      .then((lines) => {
        if (current) set({ code, language, lines });
      })
      .catch(() => {
        if (current) set(undefined);
      });
    return () => {
      current = false;
    };
  }, [code, language]);
  const lines =
    result?.code === code && result.language === language
      ? result.lines
      : undefined;
  const rows = code.split("\n");
  return (
    <div className="felix-code">
      {!hideHeader && (
        <div className="felix-code-head">
          <div>{title ?? language.toUpperCase()}</div>
          <CopyButton text={code} />
        </div>
      )}
      <pre
        tabIndex={0}
        aria-label={language + " code"}
        style={{ maxHeight, whiteSpace: wrap ? "pre-wrap" : "pre" }}
      >
        <code>
          {rows.map((line, i) => (
            <span key={i} className="felix-line">
              {lineNumbers && <span aria-hidden="true" data-number={i + 1} />}
              {lines?.[i]?.map((token, j) => (
                <span
                  key={j}
                  style={{
                    color: token.htmlStyle
                      ? `light-dark(${token.htmlStyle.color}, ${token.htmlStyle["--shiki-dark"]})`
                      : undefined,
                  }}
                >
                  {token.content}
                </span>
              )) ?? line}
              {i < rows.length - 1 && "\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
