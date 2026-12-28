import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export interface AspectRatioProps extends ComponentProps<"div"> {
  /** Width divided by height, for example `16 / 9`. */
  ratio?: number;
}

export function AspectRatio({ ratio = 1, className, style, ...props }: AspectRatioProps) {
  return (
    <div
      {...props}
      style={{ aspectRatio: ratio, ...style }}
      className={cn("relative w-full overflow-hidden rounded-card", className)}
    />
  );
}
