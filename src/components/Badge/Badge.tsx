import React from "react";
import "./Badge.css";

// ── Types ────────────────────────────────────────────

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "info";

export type BadgeSize = "sm" | "md" | "lg";

export type BadgeAppearance = "filled" | "subtle" | "outline";

export interface BadgeProps {
  /** Color variant */
  variant?: BadgeVariant;
  /** Size of the badge */
  size?: BadgeSize;
  /** Visual style — filled, subtle tint, or outline */
  appearance?: BadgeAppearance;
  /** Dot indicator instead of text */
  dot?: boolean;
  /** Animated pulse on the dot (for live/active states) */
  pulse?: boolean;
  /** Icon before the label */
  leftIcon?: React.ReactNode;
  /** Pill shape (fully rounded) — default true */
  pill?: boolean;
  /** Makes badge uppercase */
  uppercase?: boolean;
  /** Click handler — makes badge interactive */
  onClick?: () => void;
  /** Dismiss button */
  onDismiss?: () => void;
  /** Content */
  children?: React.ReactNode;
  /** Extra class */
  className?: string;
}

// ── Component ────────────────────────────────────────

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "primary",
      size = "md",
      appearance = "subtle",
      dot = false,
      pulse = false,
      leftIcon,
      pill = true,
      uppercase = false,
      onClick,
      onDismiss,
      children,
      className = "",
    },
    ref,
  ) => {
    const classes = [
      "badge",
      `badge--${variant}`,
      `badge--${size}`,
      `badge--${appearance}`,
      pill ? "badge--pill" : "badge--rounded",
      uppercase ? "badge--uppercase" : "",
      onClick ? "badge--clickable" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    // Dot-only badge (no text)
    if (dot) {
      return (
        <span ref={ref} className={classes} role="status">
          <span className={`badge__dot ${pulse ? "badge__dot--pulse" : ""}`} />
        </span>
      );
    }

    return (
      <span
        ref={ref}
        className={classes}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      >
        {leftIcon && (
          <span className="badge__icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {children && <span className="badge__label">{children}</span>}

        {onDismiss && (
          <button
            className="badge__dismiss"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            aria-label="Remove"
            tabIndex={0}
          >
            <svg
              viewBox="0 0 10 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M2 2l6 6M8 2l-6 6" />
            </svg>
          </button>
        )}
      </span>
    );
  },
);

Badge.displayName = "Badge";
