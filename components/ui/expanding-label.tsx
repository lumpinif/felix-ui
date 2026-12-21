import type { ReactNode } from "react";
import "./expanding-label.css";

/** Keep the label mounted so a second selection reverses the current transition. */
export function ExpandingLabel({
  visible,
  children,
}: {
  visible: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className="expanding-label"
      aria-hidden={!visible}
      data-visible={visible || undefined}
    >
      <span>
        <span>{children}</span>
      </span>
    </span>
  );
}
