import type { ReactNode } from "react";
import "./reveal.css";
/** Keep the leading content anchored. The trailing slot stays available to touch and keyboard users. */
export function Reveal({
  children,
  trailing,
  pinned = false,
}: {
  children: ReactNode;
  trailing: ReactNode;
  pinned?: boolean;
}) {
  return (
    <div className="reveal" data-pinned={pinned || undefined}>
      {children}
      <div className="reveal-track">
        <div>
          <div className="reveal-action">{trailing}</div>
        </div>
      </div>
    </div>
  );
}
