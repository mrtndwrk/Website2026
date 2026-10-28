import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { LoadingIndicator } from "./LoadingIndicator";

type Variant = "filled" | "tonal" | "outlined" | "text";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  filled: "bg-primary text-on-primary",
  tonal: "bg-secondary-container text-on-secondary-container",
  outlined: "text-primary shadow-[inset_0_0_0_1px_var(--md-outline)]",
  text: "text-primary !px-3.5",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 rounded-3xl text-base",
  lg: "h-14 px-7 rounded-[28px] text-[17px]",
};

interface Common {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  children: ReactNode;
  className?: string;
}

function classes(variant: Variant, size: Size, className = "") {
  return `state press-morph inline-flex items-center justify-center gap-2 font-medium no-underline disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${variants[variant]} ${className}`;
}

export function Button({
  variant = "filled",
  size = "md",
  icon,
  loading = false,
  children,
  className,
  ...rest
}: Common & { loading?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, className)} aria-busy={loading || undefined} {...rest}>
      {loading ? <LoadingIndicator size={20} /> : icon && <Icon name={icon} size={20} />}
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "filled",
  size = "md",
  icon,
  children,
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={classes(variant, size, className)} {...rest}>
      {icon && <Icon name={icon} size={20} />}
      {children}
    </a>
  );
}
