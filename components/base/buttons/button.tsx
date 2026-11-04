import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps, ReactNode } from "react";

type ButtonProps = Omit<ComponentProps<"button">, "color"> & {
  color?: "primary" | "secondary" | "primary-destructive";
  size?: "sm" | "md" | "lg";
  iconLeading?: ReactNode;
  loading?: boolean;
  asChild?: boolean;
};

export function Button({
  color = "primary",
  size = "md",
  iconLeading,
  loading = false,
  asChild = false,
  className = "",
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `u-button u-button--${color} u-button--${size} ${className}`;
  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    );
  }
  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <span className="button-spinner" aria-hidden />
      ) : (
        iconLeading && (
          <span className="button-icon" aria-hidden>
            {iconLeading}
          </span>
        )
      )}
      {children}
    </button>
  );
}
