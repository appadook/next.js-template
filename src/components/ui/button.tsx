import { cn } from "@/lib/utils/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

const variantClassMap: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "ui-button ui-button--primary",
  secondary: "ui-button ui-button--secondary",
  ghost: "ui-button ui-button--ghost",
  danger: "ui-button ui-button--danger"
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button className={cn(variantClassMap[variant], className)} {...props} />;
}
