import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

/*
  Button variants: action (green gradient, the one main action),
  default (grey gradient), outline, ghost, and danger for destructive
  confirms. size "sm" is 2rem tall.
*/
export type ButtonVariant = "action" | "default" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

const variants: Record<ButtonVariant, string> = {
  action: "border-brand-300 bg-gradient-to-b from-brand-500 to-brand-700 hover:from-brand-400 hover:to-brand-600",
  default: "border-neutral-700 bg-gradient-to-b from-neutral-750 to-neutral-800 hover:from-neutral-700 hover:to-neutral-750",
  outline: "border-neutral-700 bg-neutral-900 hover:bg-neutral-850",
  ghost: "border-transparent bg-transparent hover:bg-white/5",
  danger: "border-red-500 bg-red-600 hover:bg-red-500",
};

export function buttonClasses(variant: ButtonVariant = "default", size: ButtonSize = "md", className?: string) {
  return clsx(
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-ui border-[0.5px] text-sm font-medium leading-5 text-white transition-colors",
    "disabled:pointer-events-none disabled:opacity-40",
    size === "sm" ? "h-8 px-3" : "h-9 px-3.5",
    variants[variant],
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "default", size = "md", className, type = "button", ...props }, ref,
) {
  return <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...props} />;
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Exclude<ButtonVariant, "danger">;
  size?: ButtonSize;
  "aria-label": string;
}

/** IconButton: square, icon only, always labelled. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "outline", size = "sm", className, type = "button", ...props }, ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-ui border-[0.5px] text-white transition-colors [&_svg]:size-4",
        size === "sm" ? "size-8" : "size-9",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
});
