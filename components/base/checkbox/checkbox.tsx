"use client";
import { useId, type ComponentProps } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  label: string;
  hint?: string;
  size?: "sm" | "md";
};

export function Checkbox({
  label,
  hint,
  size = "sm",
  id,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className={`u-checkbox u-checkbox--${size}`}>
      <input
        {...props}
        type="checkbox"
        id={inputId}
        aria-describedby={hint ? inputId + "-hint" : undefined}
      />
      <div>
        <label htmlFor={inputId}>{label}</label>
        {hint && <p id={inputId + "-hint"}>{hint}</p>}
      </div>
    </div>
  );
}
