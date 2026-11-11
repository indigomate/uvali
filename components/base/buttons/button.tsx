import { Slot, Slottable } from "@radix-ui/react-slot";
import type { ComponentProps, ReactNode } from "react";

// State and surface treatment adapted from Untitled UI React's MIT-licensed
// button component. The markup stays native to Uvali's Radix-based system.
function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5.5 14.5 14.5 5.5m0 0H7.75m6.75 0v6.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonProps = Omit<ComponentProps<"button">, "color"> & {
  color?: "primary" | "secondary" | "primary-destructive";
  size?: "sm" | "md" | "lg";
  iconLeading?: ReactNode;
  iconTrailing?: ReactNode;
  loading?: boolean;
  asChild?: boolean;
  showArrow?: boolean;
};

export function Button({
  color = "primary",
  size = "md",
  iconLeading,
  iconTrailing,
  loading = false,
  asChild = false,
  showArrow = true,
  className = "",
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `u-button u-button--${color} u-button--${size} ${className}`;
  const trailing = showArrow ? (
    <span className="u-button__trail" aria-hidden>
      {iconTrailing ?? <ArrowUpRightIcon />}
    </span>
  ) : null;
  if (asChild) {
    return (
      <Slot className={classes} aria-busy={loading || undefined} {...props}>
        {iconLeading && (
          <span className="button-icon" aria-hidden>
            {iconLeading}
          </span>
        )}
        <Slottable>{children}</Slottable>
        {trailing}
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
      data-loading={loading || undefined}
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
      <span className="u-button__text">{children}</span>
      {!loading && trailing}
    </button>
  );
}
