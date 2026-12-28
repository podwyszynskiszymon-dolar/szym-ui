import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export type LabelProps = ComponentProps<"label">;

export function Label({ className, ...props }: LabelProps) {
  return (
    // The consumer supplies `htmlFor` or nests the control.
    // oxlint-disable-next-line jsx-a11y/label-has-associated-control
    <label
      {...props}
      className={cn("select-none text-sm font-medium text-foreground", className)}
    />
  );
}
