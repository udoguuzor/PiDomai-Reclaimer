import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "solid" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  solid: "bg-sky-500 text-white hover:bg-sky-400 focus:ring-sky-400",
  outline:
    "border border-slate-700 bg-transparent text-slate-100 hover:border-slate-500 hover:bg-slate-900 focus:ring-sky-400",
  ghost: "bg-slate-800 text-slate-100 hover:bg-slate-700 focus:ring-slate-400",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

const Button = ({
  variant = "solid",
  size = "md",
  className = "",
  type,
  ...props
}: ButtonProps) => (
  <button
    type={type ?? "button"}
    className={`inline-flex items-center justify-center rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    {...props}
  />
);

export default Button;
