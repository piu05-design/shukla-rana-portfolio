import { cn } from "@/lib/utils";
import type { CategoryKey } from "../types";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../types";

interface BadgeProps {
  children?: React.ReactNode;
  category?: CategoryKey;
  variant?: "default" | "outline" | "accent" | "primary";
  className?: string;
}

export function Badge({
  children,
  category,
  variant = "default",
  className,
}: BadgeProps) {
  if (category) {
    return (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
          CATEGORY_COLORS[category],
          className,
        )}
      >
        {CATEGORY_LABELS[category]}
      </span>
    );
  }

  const variantClasses = {
    default: "bg-muted text-muted-foreground border-border",
    outline: "bg-transparent text-foreground border-border",
    accent: "bg-primary/15 text-primary border-primary/30",
    primary: "bg-primary/15 text-primary border-primary/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
