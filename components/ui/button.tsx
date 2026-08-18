import React from "react";

export type ButtonVariant = "primary" | "secondary" | "dark" | "ghost";
export type ButtonSize = "default" | "large";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-green text-brand-black font-medium hover:brightness-95 active:brightness-90 shadow-sm border border-transparent",
  secondary:
    "bg-transparent text-text-primary border border-border-light hover:bg-surface-secondary active:bg-border-light",
  dark:
    "bg-brand-black text-text-inverse border border-border-dark hover:bg-brand-charcoal hover:border-brand-green/30 active:bg-brand-dark-surface",
  ghost:
    "bg-transparent text-text-primary hover:bg-black/5 active:bg-black/10 border border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "min-h-[48px] px-6 py-3 text-[15px]",
  large: "min-h-[52px] px-7 py-3.5 text-[16px]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "default",
      className = "",
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyle =
      "inline-flex items-center justify-center font-medium rounded-[10px] transition-all duration-200 ease-out cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

    const variantStyle = variantStyles[variant] || variantStyles.primary;
    const sizeStyle = sizeStyles[size] || sizeStyles.default;

    const combinedClassName = `${baseStyle} ${sizeStyle} ${variantStyle} ${className}`.trim();

    return (
      <button
        ref={ref}
        type={type}
        className={combinedClassName}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
