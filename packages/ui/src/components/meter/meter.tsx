"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import type { ComponentProps, ReactNode } from "react";
import { mergeClass } from "../../lib/utils";

export type MeterProps = Omit<ComponentProps<typeof BaseMeter.Root>, "children"> & {
  /** Visible label. Without one, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. */
  showValue?: boolean;
  /** Extra classes for the filled part of the bar. */
  indicatorClassName?: string;
};

export function Meter({ className, label, showValue, indicatorClassName, ...props }: MeterProps) {
  return (
    <BaseMeter.Root
      {...props}
      className={mergeClass("grid w-full grid-cols-[1fr_auto] gap-y-2", className)}
    >
      {label != null && (
        <BaseMeter.Label className="text-sm font-medium text-foreground">{label}</BaseMeter.Label>
      )}
      {showValue && (
        <BaseMeter.Value className="col-start-2 text-sm tabular-nums text-muted-foreground" />
      )}
      <BaseMeter.Track className="col-span-full h-3.5 overflow-hidden rounded-mini bg-track shadow-mini-inset">
        <BaseMeter.Indicator
          className={mergeClass(
            "rounded-mini bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none",
            indicatorClassName,
          )}
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}
