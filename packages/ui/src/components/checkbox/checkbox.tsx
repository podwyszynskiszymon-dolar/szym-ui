"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { mergeClass } from "../../lib/utils";

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, "children">;

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      {...props}
      className={mergeClass(
        `inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-mini border border-border-input bg-background transition-[background-color,border-color,scale] duration-200 ease-spring hover:border-border-input-hover active:not-data-disabled:scale-[0.85] motion-reduce:transition-none data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
        className,
      )}
    >
      <BaseCheckbox.Indicator className="group/mark text-primary-foreground data-unchecked:hidden">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          {/* One dash as long as the path, slid into view so the mark draws itself. */}
          <path
            d={props.indeterminate ? "M5 12h14" : "m4 12 5 5L20 6"}
            pathLength={1}
            strokeDasharray={1}
            className="transition-[stroke-dashoffset] duration-300 ease-out group-data-starting-style/mark:[stroke-dashoffset:1] motion-reduce:transition-none"
          />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
