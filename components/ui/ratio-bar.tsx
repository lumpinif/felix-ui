import { Fragment, type ComponentProps, type ReactNode } from "react";
export type RatioSegment = { label: string; value: number; color: string };
type Props = Omit<ComponentProps<"div">, "children"> & {
  segments: readonly RatioSegment[];
  gap?: number;
  thickness?: number;
  rounded?: boolean;
  renderSegment?: (
    segment: RatioSegment,
    bar: React.ReactElement<ComponentProps<"span">>,
  ) => ReactNode;
};
export function RatioBar({
  segments,
  thickness = 6,
  gap = 2,
  rounded = false,
  renderSegment,
  style,
  ...props
}: Props) {
  const visible = segments.filter(
    (s) => Number.isFinite(s.value) && s.value > 0,
  );
  const max = visible.reduce((max, s) => Math.max(max, s.value), 0);
  return (
    <div
      role="img"
      aria-label={
        visible.map((s) => s.label + " " + s.value).join(", ") || "No data"
      }
      {...props}
      style={{
        display: "flex",
        height: thickness,
        gap: Math.max(0, gap),
        overflow: "hidden",
        borderRadius: 999,
        background: visible.length ? undefined : "var(--muted)",
        ...style,
      }}
    >
      {visible.map((segment) => {
        const bar = (
          <span
            style={{
              flex: segment.value / max + " 1 0%",
              background: segment.color,
              borderRadius: rounded ? 999 : 0,
            }}
          />
        );
        return (
          <Fragment key={segment.label}>
            {renderSegment ? renderSegment(segment, bar) : bar}
          </Fragment>
        );
      })}
    </div>
  );
}
