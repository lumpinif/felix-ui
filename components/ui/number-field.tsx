"use client";

import { NumberField as Field } from "@base-ui/react/number-field";
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useRef,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type LabelHTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";
import { fontWeights } from "@/lib/font-weight";
import { useIcons } from "@/lib/icon-context";
import { nestedRadius, useShape } from "@/lib/shape-context";
import { useSize, type SizeVariant } from "@/lib/size-context";
import { inputClasses } from "@/components/ui/input";
import {
  useFluidHover,
  useRegisterFluidHoverItem,
} from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";

interface NumberFieldContextValue {
  inputId: string;
  size?: SizeVariant;
  steppers: boolean;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
}
const NumberFieldContext = createContext<NumberFieldContextValue | null>(null);
function useNumberField(part: string) {
  const context = useContext(NumberFieldContext);
  if (!context) throw new Error(part + " requires NumberField");
  return context;
}

type InputPassthrough =
  | "placeholder"
  | "required"
  | "autoFocus"
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
  | "aria-invalid";

interface NumberFieldProps
  extends
    Omit<
      HTMLAttributes<HTMLDivElement>,
      "defaultValue" | "onChange" | InputPassthrough
    >,
    Pick<InputHTMLAttributes<HTMLInputElement>, InputPassthrough> {
  /** The value, controlled. null is an empty field. */
  value?: number | null;
  /** The starting value, uncontrolled. */
  defaultValue?: number | null;
  /** Called with the new value after a step, a scrub, or a committed edit. */
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** One press of an arrow key or a button. Default 1, or 0.01 for a
   *  percent format (one percentage point). */
  step?: number;
  /** The step with Shift held, and on PageUp / PageDown. Default 10 × step. */
  largeStep?: number;
  /** The step with Alt held. Default step / 10. */
  smallStep?: number;
  /** Intl.NumberFormat options for the shown value: currency, percent,
   *  units, fraction digits. */
  format?: Intl.NumberFormatOptions;
  /** The locale for formatting and parsing. Default "en-US", so the server
   *  and the browser render the same text. */
  locale?: string;
  /** Pins the field to one step of the size ladder. Omitted, it follows
   *  the surrounding SizeProvider. */
  size?: SizeVariant;
  disabled?: boolean;
  readOnly?: boolean;
  /** Show the − and + buttons. Default true. */
  steppers?: boolean;
  /** The input's id, for a FieldLabel's htmlFor. */
  id?: string;
  /** Submits the value with a form under this name. */
  name?: string;
  /** Parts to compose (a NumberFieldScrubArea, a NumberFieldGroup).
   *  Omitted, the field renders its group alone. */
  children?: ReactNode;
}

const NumberField = forwardRef<HTMLDivElement, NumberFieldProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      step: stepProp,
      largeStep: largeStepProp,
      smallStep: smallStepProp,
      format,
      locale = "en-US",
      size,
      disabled = false,
      readOnly = false,
      steppers = true,
      id,
      name,
      placeholder,
      required,
      autoFocus,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      "aria-describedby": ariaDescribedby,
      "aria-invalid": ariaInvalid,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const step = stepProp ?? (format?.style === "percent" ? 0.01 : 1);
    const ctx = {
      inputId,
      size,
      steppers,
      inputProps: {
        placeholder,
        required,
        autoFocus,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledby,
        "aria-describedby": ariaDescribedby,
        "aria-invalid": ariaInvalid,
      },
    };
    return (
      <NumberFieldContext.Provider value={ctx}>
        <Field.Root
          ref={ref}
          id={inputId}
          name={name}
          value={valueProp}
          defaultValue={defaultValue ?? undefined}
          onValueChange={onValueChange}
          min={min}
          max={max}
          step={step}
          snapOnStep
          smallStep={smallStepProp ?? step / 10}
          largeStep={largeStepProp ?? step * 10}
          locale={locale}
          format={format}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          data-slot="number-field"

          // Label above the field, 4px apart, like a vertical Field.
          className={cn("flex w-full min-w-0 flex-col gap-1", className)}
          {...props}
        >
          {children ?? <NumberFieldGroup />}
        </Field.Root>
      </NumberFieldContext.Provider>
    );
  },
);
NumberField.displayName = "NumberField";

interface NumberFieldGroupProps extends HTMLAttributes<HTMLSpanElement> {
  /** Replaces the input and its buttons. */
  children?: ReactNode;
}

/** The field itself: the input, with the − and + buttons inset at its
 *  right end. */
const NumberFieldGroup = forwardRef<HTMLSpanElement, NumberFieldGroupProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useNumberField("NumberFieldGroup");
    const compact = useSize(ctx.size).variant === "compact";
    return (
      <span
        ref={ref}
        data-slot="number-field-group"
        className={cn("relative block w-full min-w-0", className)}
        {...props}
      >
        {children ?? (
          <>
            <NumberFieldInput />
            {ctx.steppers && (
              <NumberFieldSteppers compact={compact}>
                <NumberFieldDecrement />
                <NumberFieldIncrement />
              </NumberFieldSteppers>
            )}
          </>
        )}
      </span>
    );
  },
);
NumberFieldGroup.displayName = "NumberFieldGroup";

// The − and + share one fill that glides between them, like any row of
// fluid-hover items. A button at its bound is disabled and never lights.
const StepperHoverContext = createContext<
  ((index: number, el: HTMLElement | null) => void) | null
>(null);

const isDisabledStepper = (el: HTMLElement) =>
  (el as HTMLButtonElement).disabled;

function NumberFieldSteppers({
  compact = false,
  layout = "trailing",
  children,
}: {
  compact?: boolean;
  layout?: "trailing" | "split";
  children: ReactNode;
}) {
  const split = layout === "split";
  const containerRef = useRef<HTMLSpanElement>(null);
  const shape = useShape();
  const hover = useFluidHover(containerRef, {
    axis: "x",
    isItemDisabled: isDisabledStepper,
  });
  // Corners nested inside the field's, from the 4px (2px) inset.
  const radius = nestedRadius(shape.inputRadius, compact ? 2 : 4);
  return (
    <span
      ref={containerRef}
      data-slot="number-field-steppers"
      className={
        split
          ? "relative flex items-center"
          : "absolute inset-y-0 my-auto flex h-fit items-center"
      }
      // The buttons sit inset like segmented tabs: 4px from the edge, 2px
      // compact, the same as Input type="number".
      style={{
        right: split ? undefined : compact ? 2 : 4,
        ["--stepper-radius" as string]: `${radius}px`,
      }}
      onMouseEnter={hover.handlers.onMouseEnter}
      onMouseMove={hover.handlers.onMouseMove}
      onMouseLeave={hover.handlers.onMouseLeave}
    >
      <FluidHoverHighlight
        hover={hover}
        className="[border-radius:var(--stepper-radius)]"
      />
      <StepperHoverContext.Provider value={hover.registerItem}>
        {children}
      </StepperHoverContext.Provider>
    </span>
  );
}

type NumberFieldInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "type" | "size"
>;

const NumberFieldInput = forwardRef<HTMLInputElement, NumberFieldInputProps>(
  ({ className, style, ...props }, ref) => {
    const ctx = useNumberField("NumberFieldInput");
    const shape = useShape();
    const sizeClasses = useSize(ctx.size);
    const compact = sizeClasses.variant === "compact";

    return (
      <Field.Input
        ref={ref}
        data-slot="number-field-input"
        {...ctx.inputProps}
        className={cn(
          inputClasses,
          shape.input,
          sizeClasses.control,
          sizeClasses.px,
          sizeClasses.field,
          // Digits of one width, so a stepped value never shifts its
          // neighbors.
          "tabular-nums",
          // Room for both buttons, their inset and the gap before the text:
          // 4 + 28 + 28 + 8, 2 + 24 + 24 + 4 compact.
          ctx.steppers && (compact ? "pr-[54px]" : "pr-[68px]"),
          className,
        )}
        style={{ fontVariationSettings: fontWeights.normal, ...style }}
        {...props}
      />
    );
  },
);
NumberFieldInput.displayName = "NumberFieldInput";

interface NumberFieldStepperProps extends Omit<
  HTMLAttributes<HTMLButtonElement>,
  "children"
> {
  children?: ReactNode;
}

function makeStepper(direction: 1 | -1, displayName: string) {
  const Stepper = forwardRef<HTMLButtonElement, NumberFieldStepperProps>(
    ({ className, style, children, ...props }, ref) => {
      const ctx = useNumberField(displayName);
      const Part = direction === 1 ? Field.Increment : Field.Decrement;
      const registerItem = useContext(StepperHoverContext);
      const ownRef = useRef<HTMLButtonElement | null>(null);
      useRegisterFluidHoverItem(
        registerItem ?? undefined,
        direction === 1 ? 1 : 0,
        ownRef as RefObject<HTMLElement | null>,
      );
      const icons = useIcons();
      const Icon = direction === 1 ? icons.plus : icons.minus;
      const shape = useShape();
      const sizeClasses = useSize(ctx.size);
      const compact = sizeClasses.variant === "compact";
      // Corners nested inside the field's, from the 4px (2px) inset.
      const radius = nestedRadius(shape.inputRadius, compact ? 2 : 4);
      return (
        <Part
          ref={(node) => {
            ownRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          type="button"
          // Arrow keys already step the focused input, so the buttons stay
          // out of the tab order and keep focus where it is.
          tabIndex={-1}
          aria-label={direction === 1 ? "Increase" : "Decrease"}
          aria-controls={ctx.inputId}
          data-slot={
            direction === 1
              ? "number-field-increment"
              : "number-field-decrement"
          }
          className={cn(
            "relative flex shrink-0 cursor-pointer items-center justify-center text-muted-foreground outline-none",
            "transition-colors duration-80 hover:text-foreground active:bg-active",
            // Inside the field the shared fill lights them; alone, their own.
            !registerItem && "hover:bg-hover",
            "disabled:pointer-events-none disabled:opacity-50",
            compact ? "size-6" : "size-7",
            className,
          )}
          style={{ borderRadius: radius, ...style }}
          {...props}
        >
          {children ?? (
            <Icon size={sizeClasses.icon} strokeWidth={1.5} aria-hidden />
          )}
        </Part>
      );
    },
  );
  Stepper.displayName = displayName;
  return Stepper;
}

const NumberFieldDecrement = makeStepper(-1, "NumberFieldDecrement");
const NumberFieldIncrement = makeStepper(1, "NumberFieldIncrement");

interface NumberFieldScrubAreaProps extends LabelHTMLAttributes<HTMLLabelElement> {
  pixelsPerStep?: number;
}
const NumberFieldScrubArea = forwardRef<
  HTMLLabelElement,
  NumberFieldScrubAreaProps
>(({ pixelsPerStep = 4, className, ...props }, ref) => {
  const ctx = useNumberField("NumberFieldScrubArea");
  const size = useSize(ctx.size);
  return (
    <Field.ScrubArea
      pixelSensitivity={pixelsPerStep}
      render={<label ref={ref} htmlFor={ctx.inputId} {...props} />}
      data-slot="number-field-scrub-area"
      className={cn(
        "inline-grid w-fit select-none text-muted-foreground cursor-ew-resize touch-pan-y hover:text-foreground data-[scrubbing]:text-foreground",
        size.type.body,
        className,
      )}
    />
  );
});
NumberFieldScrubArea.displayName = "NumberFieldScrubArea";

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldSteppers,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldScrubArea,
};
export type {
  NumberFieldProps,
  NumberFieldGroupProps,
  NumberFieldInputProps,
  NumberFieldStepperProps,
  NumberFieldScrubAreaProps,
};
