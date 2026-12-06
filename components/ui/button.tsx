import type { ComponentProps, ReactNode } from "react";

const BASE_STYLES = [
  "group/button inline-flex shrink-0 items-center justify-center gap-2",
  "rounded-xl border border-transparent font-semibold whitespace-nowrap select-none",
  "transition-all duration-150 ease-out outline-none",
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0",
].join(" ");

const VARIANT_STYLES = {
  default:
    "bg-primary text-primary-foreground shadow-sm hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-secondary text-secondary-foreground border-border/60 hover:bg-primary/12 hover:text-primary",
  outline:
    "border-border bg-surface text-foreground shadow-2xs hover:bg-secondary/70 hover:border-primary/40 hover:text-primary",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-secondary/80 hover:text-primary",
  soft:
    "bg-muted text-foreground hover:bg-secondary hover:text-primary",
  destructive:
    "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive hover:text-destructive-foreground focus-visible:ring-destructive",
  link:
    "bg-transparent text-primary underline-offset-4 hover:underline active:translate-y-0 px-1",
} as const;

const SIZE_STYLES = {
  xs: "h-7 rounded-lg px-2.5 text-xs gap-1.5 [&_svg:not([class*='size-'])]:size-3.5",
  sm: "h-8 rounded-lg px-3 text-xs gap-1.5 [&_svg:not([class*='size-'])]:size-3.5",
  default: "h-10 px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
  lg: "h-11 px-5 text-sm [&_svg:not([class*='size-'])]:size-4",
  xl: "h-12 rounded-2xl px-6 text-base [&_svg:not([class*='size-'])]:size-5",
  icon: "size-9 rounded-lg p-0 [&_svg:not([class*='size-'])]:size-4",
  "icon-xs": "size-7 rounded-md p-0 [&_svg:not([class*='size-'])]:size-3.5",
  "icon-sm": "size-8 rounded-lg p-0 [&_svg:not([class*='size-'])]:size-4",
  "icon-lg": "size-11 rounded-xl p-0 [&_svg:not([class*='size-'])]:size-5",
} as const;

export type ButtonVariant = keyof typeof VARIANT_STYLES;
export type ButtonSize = keyof typeof SIZE_STYLES;

export interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Generates consistent EcoPulse button classes for buttons or link elements.
 */
export function buttonVariants({
  variant = "default",
  size = "default",
  fullWidth = false,
  className,
}: ButtonVariantOptions = {}): string {
  return [
    BASE_STYLES,
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    fullWidth ? "w-full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

export interface ButtonProps
  extends Omit<ComponentProps<"button">, "children">,
    ButtonVariantOptions {
  children?: ReactNode;
  /** Displays an inline accessible spinner and disables interactions. */
  isLoading?: boolean;
  /** Optional label shown while `isLoading` is true. */
  loadingText?: string;
  /** Leading icon rendered before the label. */
  leftIcon?: ReactNode;
  /** Trailing icon rendered after the label. */
  rightIcon?: ReactNode;
}

function LoadingSpinner() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        className="opacity-90"
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Reusable EcoPulse Button component supporting variants, sizes,
 * leading/trailing icons, full-width layouts, and accessible loading states.
 */
export function Button({
  className,
  variant = "default",
  size = "default",
  fullWidth = false,
  type = "button",
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={isLoading ? "true" : undefined}
      aria-busy={isLoading || undefined}
      disabled={isDisabled}
      className={buttonVariants({ variant, size, fullWidth, className })}
      {...props}
    >
      {isLoading ? (
        <>
          <LoadingSpinner />
          {loadingText ?? children}
        </>
      ) : (
        <>
          {leftIcon && (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          {children}
          {rightIcon && (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
}

export interface ButtonGroupProps extends ComponentProps<"div"> {
  orientation?: "horizontal" | "vertical";
}

/**
 * Groups related Button actions with consistent spacing and visual alignment.
 */
export function ButtonGroup({
  orientation = "horizontal",
  className,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={[
        "inline-flex",
        orientation === "vertical"
          ? "flex-col items-stretch gap-2"
          : "flex-wrap items-center gap-2",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export default Button;
