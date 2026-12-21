"use client";
import { useId } from "react";
import { Input, type InputProps } from "@/components/ui/input";

export default function TextInput({
  shape = "pill",
  size,
  state = "default",
}: {
  shape?: InputProps["shape"];
  size?: InputProps["size"];
  state?: "default" | "invalid" | "disabled";
}) {
  const id = useId();
  const invalid = state === "invalid";
  return (
    <div className="grid w-[86%] max-w-72 gap-2 text-[13px]">
      <label htmlFor={id} className="font-medium">
        Project name
      </label>
      <Input
        id={id}
        shape={shape}
        size={size}
        placeholder="Untitled project"
        disabled={state === "disabled"}
        aria-invalid={invalid}
        aria-describedby={invalid ? id + "-error" : undefined}
      />
      {invalid && (
        <span
          id={id + "-error"}
          className="text-xs text-red-700 dark:text-red-400"
        >
          This project name is already in use.
        </span>
      )}
    </div>
  );
}
