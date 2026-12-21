"use client";

import { Tooltip as Tip } from "@base-ui/react/tooltip";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import "@fontsource-variable/inter/standard.css";
import "./tooltip.css";

export type TooltipSide = "top" | "bottom";
type Hint = { label: string; shortcut?: string; side?: TooltipSide };
export interface TooltipProps extends Hint {
  children: ReactElement;
  skip?: string | ((trigger: HTMLElement) => boolean);
}
export interface TooltipGroupProps {
  children: ReactNode;
  side?: TooltipSide;
  openDelay?: number;
  closeDelay?: number;
}

const Grouped = createContext(false);
// Check the label at open time: resizing a sidebar can hide its text.
const conditions = new WeakMap<HTMLElement, TooltipProps["skip"]>();

export function TooltipGroup({
  children,
  side = "top",
  openDelay = 400,
  closeDelay = 300,
}: TooltipGroupProps) {
  const actions = useRef<Tip.Root.Actions>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!visible) return;
    const dismiss = () => actions.current?.close();
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => {
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [visible]);

  return (
    <Grouped.Provider value={true}>
      <Tip.Provider
        delay={openDelay}
        closeDelay={closeDelay}
        timeout={closeDelay}
      >
        <Tip.Root<Hint>
          disableHoverablePopup
          actionsRef={actions}
          onOpenChange={(open, event) => {
            const trigger = event.trigger;
            if (open && trigger instanceof HTMLElement) {
              const test = conditions.get(trigger);
              if (
                trigger.matches('[aria-expanded="true"],[data-popup-open]') ||
                (typeof test === "function"
                  ? test(trigger)
                  : test && trigger.matches(test))
              ) {
                event.cancel();
                return;
              }
            }
            setVisible(open);
          }}
        >
          {({ payload }) => (
            <>
              {children}
              <Tip.Portal>
                <Tip.Positioner
                  className="felix-hint"
                  side={payload?.side ?? side}
                  sideOffset={10}
                  collisionPadding={8}
                  arrowPadding={8}
                >
                  <Tip.Popup className="felix-hint-body">
                    <Tip.Arrow className="felix-hint-arrow">
                      <svg width="10" height="5" viewBox="0 0 10 5">
                        <path
                          fill="currentColor"
                          d="M0 5 3.65 1Q5 -.4 6.35 1L10 5Z"
                        />
                      </svg>
                    </Tip.Arrow>
                    <Tip.Viewport className="felix-hint-window">
                      <span className="felix-hint-label">
                        {payload?.label}
                        {payload?.shortcut && <kbd>{payload.shortcut}</kbd>}
                      </span>
                    </Tip.Viewport>
                  </Tip.Popup>
                </Tip.Positioner>
              </Tip.Portal>
            </>
          )}
        </Tip.Root>
      </Tip.Provider>
    </Grouped.Provider>
  );
}

export function Tooltip({
  children,
  label,
  shortcut,
  side,
  skip,
}: TooltipProps) {
  const grouped = useContext(Grouped);
  const payload = useMemo(
    () => ({ label, shortcut, side }),
    [label, shortcut, side],
  );
  const trigger = (
    <Tip.Trigger
      payload={payload}
      render={children}
      aria-keyshortcuts={shortcut}
      ref={(el: HTMLElement | null) => {
        if (!el || !skip) return;
        conditions.set(el, skip);
        return () => {
          conditions.delete(el);
        };
      }}
    />
  );
  return grouped ? (
    trigger
  ) : (
    <TooltipGroup side="bottom">{trigger}</TooltipGroup>
  );
}
