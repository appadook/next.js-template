import { cn } from "@/lib/utils/cn";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "success" | "warning";
};

const toneClassMap: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "ui-badge ui-badge--neutral",
  success: "ui-badge ui-badge--success",
  warning: "ui-badge ui-badge--warning"
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return <span className={cn(toneClassMap[tone], className)} {...props} />;
}
