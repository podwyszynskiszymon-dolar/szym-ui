"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { mergeClass } from "../../lib/utils";

export type ProgressProps = Omit<ComponentProps<typeof BaseProgress.Root>, "children"> & {
  /** Visible label. Without one, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. */
  showValue?: boolean;
  /** Extra classes for the filled part of the bar. */
  indicatorClassName?: string;
};

export function Progress({ className, label, showValue, indicatorClassName, ...props }: ProgressProps) {
  return (
    <BaseProgress.Root
      {...props}
      className={mergeClass("grid w-full grid-cols-[1fr_auto] gap-y-2", className)}
    >
      {label != null && (
        <BaseProgress.Label className="text-sm font-medium text-foreground">{label}</BaseProgress.Label>
      )}
      {showValue && (
        <BaseProgress.Value className="col-start-2 text-sm tabular-nums text-muted-foreground" />
      )}
      <BaseProgress.Track className="col-span-full h-3.5 overflow-hidden rounded-mini bg-track shadow-mini-inset">
        <BaseProgress.Indicator
          className={mergeClass(
            "rounded-mini bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none data-indeterminate:w-1/3 data-indeterminate:animate-pulse",
            indicatorClassName,
          )}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
